// Workers Static Assets responde 200 con el archivo completo aunque la petición
// traiga `Range`. Safari en iOS exige 206 para reproducir un MP4, así que las rutas
// /videos/* pasan primero por el worker (ver `run_worker_first` en wrangler.jsonc)
// y aquí se recorta el tramo pedido.

interface AssetsBinding {
  fetch(input: Request | string | URL, init?: RequestInit): Promise<Response>;
}

export const VIDEO_PREFIX = "/videos/";

type ByteRange = { start: number; end: number };

/** Un solo rango `bytes=a-b`, `bytes=a-` o `bytes=-n`. Devuelve null si no aplica, "invalid" si no se puede servir. */
export function parseRange(header: string | null, size: number): ByteRange | null | "invalid" {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!match) return null; // varios rangos u otra unidad: se responde el archivo completo
  const [, rawStart, rawEnd] = match;
  if (rawStart === "" && rawEnd === "") return null;

  let start: number;
  let end: number;
  if (rawStart === "") {
    const suffix = Number(rawEnd);
    if (suffix === 0) return "invalid";
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  }
  if (start >= size || start > end) return "invalid";
  return { start, end };
}

function sliceBody(body: ReadableStream<Uint8Array>, start: number, end: number): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  let offset = 0;
  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          controller.close();
          return;
        }
        const chunkStart = offset;
        offset += value.byteLength;
        if (offset <= start) continue;
        const from = Math.max(0, start - chunkStart);
        const to = Math.min(value.byteLength, end + 1 - chunkStart);
        if (to > from) controller.enqueue(value.subarray(from, to));
        if (offset > end) {
          controller.close();
          await reader.cancel();
        }
        return;
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

type FixedLengthStreamCtor = new (length: number) => TransformStream<Uint8Array, Uint8Array>;

// Un ReadableStream cualquiera sale como chunked y Cloudflare descarta el
// Content-Length; FixedLengthStream (propio de Workers) lo conserva. En Node
// (tests) no existe y se devuelve el stream tal cual.
function withFixedLength(stream: ReadableStream<Uint8Array>, length: number): ReadableStream<Uint8Array> {
  const Fixed = (globalThis as { FixedLengthStream?: FixedLengthStreamCtor }).FixedLengthStream;
  if (typeof Fixed !== "function") return stream;
  const fixed = new Fixed(length);
  stream.pipeTo(fixed.writable).catch(() => {});
  return fixed.readable;
}

// En producción, la respuesta de env.ASSETS no expone Content-Length al worker
// (Cloudflare lo agrega después, al enviarla). La primera petición con rango de
// cada archivo lo lee entero para medirlo; desde ahí el tamaño queda en memoria
// del isolate, por ruta y ETag, y las siguientes se recortan en streaming.
const knownSizes = new Map<string, number>();

async function discard(body: ReadableStream | null): Promise<void> {
  try {
    await body?.cancel();
  } catch {
    // ya consumido o cerrado
  }
}

export async function serveVideo(request: Request, assets: AssetsBinding): Promise<Response> {
  const rangeHeader = request.headers.get("range");
  const assetHeaders = new Headers(request.headers);
  assetHeaders.delete("range");
  assetHeaders.delete("if-range");
  const asset = await assets.fetch(new Request(request.url, { method: request.method, headers: assetHeaders }));

  if (asset.status !== 200) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  const etag = asset.headers.get("etag");
  const ifRange = request.headers.get("if-range");
  const wantsRange = Boolean(rangeHeader) && !(ifRange && ifRange !== etag);
  const key = `${new URL(request.url).pathname}|${etag ?? ""}`;

  const declared = Number(asset.headers.get("content-length"));
  let size = Number.isFinite(declared) && declared > 0 ? declared : knownSizes.get(key);
  let buffered: Uint8Array | null = null;

  if (size === undefined) {
    // Sin tamaño conocido: una respuesta completa no lo necesita, y en HEAD no hay cuerpo que medir.
    if (!wantsRange || request.method === "HEAD") return new Response(asset.body, { status: 200, headers });
    buffered = new Uint8Array(await asset.arrayBuffer());
    size = buffered.byteLength;
  }
  knownSizes.set(key, size);

  const range = wantsRange ? parseRange(rangeHeader, size) : null;

  if (range === "invalid") {
    if (!buffered) await discard(asset.body);
    headers.set("Content-Range", `bytes */${size}`);
    headers.delete("content-length");
    return new Response(null, { status: 416, headers });
  }

  if (!range) {
    headers.set("Content-Length", String(size));
    return new Response(buffered ?? asset.body, { status: 200, headers });
  }

  headers.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
  headers.set("Content-Length", String(range.end - range.start + 1));
  if (request.method === "HEAD") {
    if (!buffered) await discard(asset.body);
    return new Response(null, { status: 206, headers });
  }
  if (buffered) return new Response(buffered.subarray(range.start, range.end + 1), { status: 206, headers });
  if (!asset.body) return new Response(null, { status: 206, headers });
  const length = range.end - range.start + 1;
  return new Response(withFixedLength(sliceBody(asset.body, range.start, range.end), length), { status: 206, headers });
}
