import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function loadWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker;
}

const env = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const ctx = {
  waitUntil() {},
  passThroughOnException() {},
};

test("renders the portfolio with security headers and SEO metadata", async () => {
  const worker = await loadWorker();

  const response = await worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  const html = await response.text();
  assert.match(html, /<html lang="es-CL">/i);
  assert.match(html, /<title>Marco Flores \| Desarrollador Salesforce en Chile<\/title>/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/marcoflores\.cl"/i);
  assert.match(html, /<script type="application\/ld\+json">/i);
  assert.match(html, /"@type":"ProfilePage"/i);
  assert.match(html, /"@type":"Person"/i);
  assert.match(html, /"@type":"WebSite"/i);
  assert.match(html, /"@id":"https:\/\/marcoflores\.cl\/#marco-flores"/i);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/marco-flores-7b40b62a8\//i);
  assert.match(html, /Marco Flores —/i);
  assert.match(html, /Salesforce Developer<\/em> en Chile/i);
  assert.match(html, />Marco Flores<\/a>/i);
  assert.match(html, /https:\/\/wa\.me\/56953994713\?text=/i);
  assert.match(html, /class="floating-whatsapp"/i);
  assert.match(html, /class="contact-constellation"/i);
  assert.match(html, /class="desktop-nav"/i);
  assert.match(html, /class="mobile-nav"/i);
  assert.match(html, /href="\/salesforce"/i);
  assert.match(html, /href="\/proyectos"/i);
  assert.match(html, /href="\/blog"/i);
  assert.doesNotMatch(html, /class="contact-expertise"/i);
  assert.doesNotMatch(html, />Scroll</i);
  assert.doesNotMatch(html, /QlikView/i);
  assert.match(html, /icons\/brands\/salesforce\.svg/i);
  assert.match(html, /icons\/brands\/whatsapp\.svg/i);
  assert.match(html, /icons\/brands\/qlik\.svg/i);
  assert.ok((html.match(/icons\/brands\/qlik\.svg/gi) ?? []).length >= 2);
  assert.match(html, /icons\/projects\/bot-assistant\.svg/i);
  assert.match(html, /href="\/marco-flores-cv\.pdf"[^>]*download="CV Marco Flores\.pdf"/i);
assert.match(html, /whatsapp-web\.js/i);
  assert.match(html, /Sistema-de-confirmaci-n-de-asistencia-por-Whatsapp-para-hospital/i);
  assert.match(html, /práctica de backend en el CESFAM Codegua/i);
  assert.match(html, />React<\/li>/i);
  assert.match(html, />Bruno<\/li>/i);
  assert.match(html, />Hardis<\/li>/i);
  assert.match(html, /\/proyectos\/orion/i);
  assert.match(html, /\/proyectos\/google-drive-salesforce/i);
  assert.match(html, /href="\/proyectos\/nexo-documental"/i);
  assert.match(html, /icons\/projects\/doc-preview\.svg/i);
  assert.match(html, /6 proyectos seleccionados publicados/i);
  assert.match(html, /href="\/salesforce"/i);
  assert.match(html, /href="https:\/\/www\.linkedin\.com\/in\/marco-flores-7b40b62a8\/"[^>]*rel="noreferrer">LinkedIn/i);
  assert.match(html, /demostraciones grabadas en el case study/i);
  assert.match(html, /LinkedIn · Marco Flores/i);
  assert.match(html, />Ver case study/i);
  assert.match(html, /"@type":"FAQPage"/i);
  assert.match(html, /class="quick-facts-grid"/i);
  assert.match(html, /Datos rápidos de Marco Flores/i);
  assert.match(html, /Región de O(?:&#x27;|')Higgins \(Sexta Región\), Chile/i);
  assert.match(html, /class="home-section-nav"/i);
  assert.match(html, /class="contact-methods"/i);
  assert.match(html, /class="credentials"/i);
  assert.match(html, /<time dateTime="2025">2025 — Actualidad<\/time>/i);
  assert.match(html, /<time dateTime="2023-12">dic\. 2023 — feb\. 2024<\/time>/i);
  assert.match(html, /CESFAM Codegua · Contrato de prácticas/i);
  assert.match(html, /href="https:\/\/municipalidaddecodegua\.cl"/i);
  assert.match(html, /href="https:\/\/banagro\.cl"/i);
  assert.match(html, /href="\/privacy"[^>]*>Privacidad<\/a>/i);
  assert.match(html, /class="code-chip"/i);
  assert.match(html, /IA aplicada/);
  assert.doesNotMatch(html, /<video /i);
  assert.doesNotMatch(html, /El asistente que audita lo que dice/i);
});

test("renders the Orion case study page with videos", async () => {
  const worker = await loadWorker();

  const response = await worker.fetch(
    new Request("http://localhost/proyectos/orion", {
      headers: { accept: "text/html" },
    }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>[^<]*Asistente para entender la l[óo]gica de Salesforce[^<]*<\/title>/i);
  assert.match(html, /class="breadcrumbs"/i);
  assert.match(html, /"@type":"BreadcrumbList"/i);
  assert.match(html, /<h1>El asistente que audita lo que dice<\/h1>/i);
  assert.match(html, /Redacta el modelo, decide el c[oó]digo/i);
  assert.match(html, /Respuesta determinista/i);
  assert.match(html, /class="flow-track"/i);
  assert.match(html, /Post-validaci[oó]n/i);
assert.match(html, />LWC<\/li>/i);
  assert.match(html, /Por qu[ée] es distinto/i);
  assert.match(html, /Preg[úu]ntale esto/i);
  assert.match(html, /Cómo funciona<\/p>/i);
  assert.match(html, /"@type":"TechArticle"/i);
  assert.match(html, /Fuentes y referencias/i);
  assert.match(html, /modelcontextprotocol\.io/i);
  assert.equal((html.match(/<video /gi) ?? []).length, 7);
  assert.ok((html.match(/preload="metadata"/gi) ?? []).length >= 7);
  ["motor-de-diagnostico", "asistente-contextual", "definiciones-de-diagnostico", "historial-de-chat", "orion-knowledge", "sla", "paneles-de-gobierno"].forEach((slug) => {
    assert.match(html, new RegExp(`src="\\/videos\\/${slug}\\.mp4"`, "i"));
  });
});

test("renders the Nexo Documental solution with roles, studies, screenshots and its demo", async () => {
  const worker = await loadWorker();

  const response = await worker.fetch(
    new Request("http://localhost/proyectos/nexo-documental", {
      headers: { accept: "text/html" },
    }),
    env,
    ctx,
  );

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>[^<]*Nexo Documental[^<]*<\/title>/i);
  assert.match(html, /<h1>El estudio legal, de principio a fin<\/h1>/i);
  assert.match(html, /<link rel="canonical" href="https:\/\/marcoflores\.cl\/proyectos\/nexo-documental"/i);
  assert.match(html, /"@type":"BreadcrumbList"/i);
  assert.match(html, /"@type":"TechArticle"/i);
  assert.match(html, /"@type":"VideoObject"/i);
  assert.equal((html.match(/<video /gi) ?? []).length, 1);
  assert.match(html, /preload="metadata"/i);
  assert.match(html, /poster="\/videos\/nexo-documental-poster\.jpg"/i);
  assert.match(html, /src="\/videos\/nexo-documental-formulario-informe\.mp4"/i);
  assert.match(html, /Lightning Message Service/i);
  assert.match(html, /datos ficticios/i);
  assert.match(html, /Repositorio documental por entidad/i);
  assert.match(html, /Estudio de Títulos/i);
  assert.match(html, /Derechos de agua/i);
  assert.match(html, /Delegación de Poderes/i);
  assert.match(html, /Redacción de Hipoteca/i);
  assert.match(html, /Abogado interno o externo/i);
  assert.match(html, /id="roles"/i);
  assert.match(html, /id="tipos-de-estudio"/i);
  assert.match(html, /src="\/images\/nexo-documental\/panel-general\.jpg"/i);
  assert.match(html, /src="\/images\/nexo-documental\/formulario-informe\.jpg"/i);
  assert.match(html, /integraciones externas y las\s+notificaciones están desactivadas/i);
  assert.match(html, /no el desarrollo completo de la aplicación como una creación independiente/i);
  assert.match(html, /Referencias técnicas de la demostración/i);
  assert.match(html, /lwc\/guide\/use-message-channel\.html/i);
});

test("serves video byte ranges with 206 so Safari on iOS can play them", async () => {
  const worker = await loadWorker();
  const bytes = Uint8Array.from({ length: 1000 }, (_, i) => i % 256);
  const assetRequests = [];
  const videoEnv = {
    ASSETS: {
      fetch: async (input) => {
        const request = new Request(input);
        assetRequests.push(request);
        // El archivo llega en trozos de 100 bytes para probar cortes entre fragmentos.
        const body = new ReadableStream({
          start(controller) {
            for (let i = 0; i < 10; i += 1) controller.enqueue(bytes.slice(i * 100, (i + 1) * 100));
            controller.close();
          },
        });
        return new Response(request.method === "HEAD" ? null : body, {
          status: 200,
          headers: { "content-type": "video/mp4", "content-length": "1000", etag: '"v1"' },
        });
      },
    },
  };
  const get = (headers = {}, method = "GET") =>
    worker.fetch(new Request("http://localhost/videos/demo.mp4", { method, headers }), videoEnv, ctx);
  const expectRange = async (range, start, end) => {
    const response = await get({ range });
    assert.equal(response.status, 206, range);
    assert.equal(response.headers.get("content-range"), `bytes ${start}-${end}/1000`, range);
    assert.equal(response.headers.get("content-length"), String(end - start + 1), range);
    assert.equal(response.headers.get("accept-ranges"), "bytes", range);
    assert.deepEqual(new Uint8Array(await response.arrayBuffer()), bytes.slice(start, end + 1), range);
  };

  const full = await get();
  assert.equal(full.status, 200);
  assert.equal(full.headers.get("accept-ranges"), "bytes");
  assert.equal(full.headers.get("x-content-type-options"), "nosniff");
  assert.equal((await full.arrayBuffer()).byteLength, 1000);

  await expectRange("bytes=0-1", 0, 1);
  await expectRange("bytes=150-349", 150, 349);
  await expectRange("bytes=900-", 900, 999);
  await expectRange("bytes=-10", 990, 999);
  await expectRange("bytes=0-5000", 0, 999);
  assert.ok(assetRequests.every((request) => !request.headers.has("range")));

  const unsatisfiable = await get({ range: "bytes=2000-" });
  assert.equal(unsatisfiable.status, 416);
  assert.equal(unsatisfiable.headers.get("content-range"), "bytes */1000");

  const staleIfRange = await get({ range: "bytes=0-9", "if-range": '"v0"' });
  assert.equal(staleIfRange.status, 200);
  assert.equal((await staleIfRange.arrayBuffer()).byteLength, 1000);

  const head = await get({ range: "bytes=10-19" }, "HEAD");
  assert.equal(head.status, 206);
  assert.equal(head.headers.get("content-range"), "bytes 10-19/1000");
});

test("serves video ranges when the assets binding omits Content-Length, as in production", async () => {
  const worker = await loadWorker();
  const bytes = Uint8Array.from({ length: 1000 }, (_, i) => (i * 7) % 256);
  const noLengthEnv = {
    ASSETS: {
      fetch: async (input) => {
        const request = new Request(input);
        const body = new ReadableStream({
          start(controller) {
            for (let i = 0; i < 10; i += 1) controller.enqueue(bytes.slice(i * 100, (i + 1) * 100));
            controller.close();
          },
        });
        return new Response(request.method === "HEAD" ? null : body, {
          status: 200,
          headers: { "content-type": "video/mp4", etag: '"v2"' },
        });
      },
    },
  };
  const get = (range) =>
    worker.fetch(new Request("http://localhost/videos/sin-largo.mp4", { headers: range ? { range } : {} }), noLengthEnv, ctx);

  // La primera petición con rango mide el archivo; la segunda ya usa el tamaño guardado.
  for (const [range, start, end] of [["bytes=0-1", 0, 1], ["bytes=250-749", 250, 749], ["bytes=-5", 995, 999]]) {
    const response = await get(range);
    assert.equal(response.status, 206, range);
    assert.equal(response.headers.get("content-range"), `bytes ${start}-${end}/1000`, range);
    assert.equal(response.headers.get("content-length"), String(end - start + 1), range);
    assert.deepEqual(new Uint8Array(await response.arrayBuffer()), bytes.slice(start, end + 1), range);
  }

  const full = await get();
  assert.equal(full.status, 200);
  assert.equal(full.headers.get("content-length"), "1000");
  assert.equal((await full.arrayBuffer()).byteLength, 1000);
});

test("renders dedicated Salesforce and project pages", async () => {
  const worker = await loadWorker();
  const pages = [
    ["/salesforce", /Experiencia Salesforce de Marco Flores/i],
    ["/proyectos", /Proyectos Salesforce, integraciones y datos/i],
    ["/proyectos/google-drive-salesforce", /Google Drive conectado con Salesforce mediante JWT Bearer/i],
    ["/proyectos/nexo-documental", /Del formulario al informe, sin cambiar de pantalla/i],
    ["/blog", /Salesforce explicado desde la implementación/i],
    ["/blog/integraciones-rest-desde-apex", /Cómo organizar integraciones REST desde Apex/i],
  ];

  for (const [path, content] of pages) {
    const response = await worker.fetch(new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }), env, ctx);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, content);
    assert.match(html, new RegExp(`<meta property="og:url" content="https:\/\/marcoflores\\.cl${path.replaceAll("/", "\\/")}"`, "i"));
    assert.match(html, /class="desktop-nav"/i);
    assert.match(html, /class="mobile-nav"/i);
    assert.match(html, /href="\/salesforce"/i);
    assert.match(html, /href="\/proyectos"/i);
    assert.match(html, /href="\/blog"/i);
    assert.match(html, /"@type":"BreadcrumbList"/i);
    assert.match(html, new RegExp(`<link rel="canonical" href="https:\\/\\/marcoflores\\.cl${path.replaceAll("/", "\\/")}"`, "i"));
  }
});

test("publishes extractable Salesforce answers and technical article schema", async () => {
  const worker = await loadWorker();
  const salesforceResponse = await worker.fetch(new Request("http://localhost/salesforce", { headers: { accept: "text/html" } }), env, ctx);
  const articleResponse = await worker.fetch(new Request("http://localhost/blog/integraciones-rest-desde-apex", { headers: { accept: "text/html" } }), env, ctx);
  const driveResponse = await worker.fetch(new Request("http://localhost/proyectos/google-drive-salesforce", { headers: { accept: "text/html" } }), env, ctx);
  const privacyResponse = await worker.fetch(new Request("http://localhost/privacy", { headers: { accept: "text/html" } }), env, ctx);
  const salesforceHtml = await salesforceResponse.text();
  const articleHtml = await articleResponse.text();
  const driveHtml = await driveResponse.text();
  const privacyHtml = await privacyResponse.text();

  assert.match(salesforceHtml, /"@type":"FAQPage"/i);
  assert.match(salesforceHtml, /¿Quién es Marco Flores\?/i);
  assert.match(salesforceHtml, /Lightning Web Components \(LWC\)/i);
  assert.match(salesforceHtml, /Experiencia respaldada por casos técnicos/i);
  assert.match(salesforceHtml, /href="\/proyectos\/orion"/i);
  assert.match(salesforceHtml, /href="\/proyectos\/google-drive-salesforce"/i);
  assert.match(salesforceHtml, /href="\/proyectos\/nexo-documental"/i);
  assert.match(salesforceHtml, /href="\/blog\/integraciones-rest-desde-apex"/i);
  assert.match(articleHtml, /"@type":"TechArticle"/i);
  assert.match(articleHtml, /HttpCalloutMock/i);
  assert.match(articleHtml, /Named Credentials/i);
  assert.match(articleHtml, /Fuentes y referencias/i);
  assert.match(articleHtml, /"@id":"https:\/\/marcoflores\.cl\/#marco-flores"/i);
  assert.match(driveHtml, /"@type":"Article"/i);
  assert.match(driveHtml, /"@id":"https:\/\/marcoflores\.cl\/#marco-flores"/i);
  assert.match(driveHtml, /Fuentes y referencias/i);
  assert.match(driveHtml, /help\.salesforce\.com\/s\/articleView\?id=sf\.remoteaccess_oauth_jwt_flow\.htm/i);
  assert.equal(privacyResponse.status, 200);
  assert.match(privacyHtml, /Privacidad y términos/i);
  assert.match(privacyHtml, /class="breadcrumbs"/i);
  assert.match(privacyHtml, /href="\/"/i);
});

test("exposes robots.txt and sitemap.xml", async () => {
  const worker = await loadWorker();
  const robotsResponse = await worker.fetch(new Request("http://localhost/robots.txt"), env, ctx);
  const sitemapResponse = await worker.fetch(new Request("http://localhost/sitemap.xml"), env, ctx);

  assert.equal(robotsResponse.status, 200);
  assert.match(await robotsResponse.text(), /Sitemap: https:\/\/marcoflores\.cl\/sitemap\.xml/i);
  assert.equal(sitemapResponse.status, 200);
  const sitemapText = await sitemapResponse.text();
  assert.match(sitemapText, /<loc>https:\/\/marcoflores\.cl<\/loc>/i);
  assert.match(sitemapText, /<loc>https:\/\/marcoflores\.cl\/proyectos\/orion<\/loc>/i);
["salesforce", "proyectos", "proyectos/google-drive-salesforce", "proyectos/nexo-documental", "blog", "blog/integraciones-rest-desde-apex", "privacy"].forEach((path) => {
    assert.match(sitemapText, new RegExp(`<loc>https:\\/\\/marcoflores\\.cl\\/${path.replaceAll("/", "\\/")}<\\/loc>`, "i"));
  });
});

test("includes the downloadable public assets", async () => {
  const assets = [
"marco-flores-cv.pdf",
    "llms.txt",
    "llms-full.txt",
    "fkgASnp9aWOV31AW5ojcevitGaXWTiUc.txt",
    "favicon.svg",
    "icons/brands/salesforce.svg",
    "icons/brands/whatsapp.svg",
    "icons/brands/qlik.svg",
    "icons/projects/bot-assistant.svg",
    "icons/projects/drive-sync.svg",
    "icons/projects/asset-trace.svg",
    "icons/projects/doc-preview.svg",
    "icons/systems/integration-nodes.svg",
    "icons/systems/code-automation.svg",
    "videos/motor-de-diagnostico.mp4",
    "videos/asistente-contextual.mp4",
    "videos/definiciones-de-diagnostico.mp4",
    "videos/historial-de-chat.mp4",
    "videos/orion-knowledge.mp4",
    "videos/sla.mp4",
    "videos/paneles-de-gobierno.mp4",
    "videos/nexo-documental-formulario-informe.mp4",
    "videos/nexo-documental-poster.jpg",
    "images/nexo-documental/panel-general.jpg",
    "images/nexo-documental/formulario-informe.jpg",
  ];

  await Promise.all(assets.map((asset) => access(new URL(`../public/${asset}`, import.meta.url))));
});
