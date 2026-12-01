import Link from "next/link";
import { Breadcrumbs, SiteFooter, SiteHeader } from "../../../components/SiteChrome";
import { createPageMetadata } from "../../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Nexo Documental · Del formulario al informe en Salesforce",
  description:
    "Caso técnico de Marco Flores: vista previa del informe junto al formulario en una aplicación Salesforce, con Lightning Web Components y Lightning Message Service. Demostración grabada con datos ficticios.",
  path: "/proyectos/nexo-documental",
  type: "article",
});

const VIDEO = "/videos/nexo-documental-formulario-informe.mp4";
const POSTER = "/videos/nexo-documental-poster.jpg";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Nexo Documental: del formulario al informe sin cambiar de pantalla",
  description:
    "Vista previa del informe junto al formulario en una aplicación Salesforce: cada guardado se publica por Lightning Message Service y el informe se actualiza sin recargar la página.",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  author: { "@id": "https://marcoflores.cl/#marco-flores" },
  mainEntityOfPage: "https://marcoflores.cl/proyectos/nexo-documental",
  video: {
    "@type": "VideoObject",
    name: "Nexo Documental · Del formulario al informe",
    description:
      "Demostración con datos ficticios: se edita el domicilio en el formulario, se guarda y el mismo valor aparece en la vista previa, el informe borrador y el PDF.",
    thumbnailUrl: `https://marcoflores.cl${POSTER}`,
    contentUrl: `https://marcoflores.cl${VIDEO}`,
    uploadDate: "2026-12-01",
    duration: "PT47S",
  },
};

const steps = [
  {
    title: "El formulario guarda por bloque.",
    text: "Cada tema del Informe Legal se guarda automáticamente al salir del campo, y el bloque informa su estado con «Guardado».",
  },
  {
    title: "Avisa por Lightning Message Service.",
    text: "Después de cada guardado, el formulario publica un mensaje en un canal propio con el registro afectado. Formulario y vista previa no se conocen entre sí.",
  },
  {
    title: "La vista previa se refresca sola.",
    text: "El componente del informe está suscrito al canal: al recibir el aviso vuelve a pedir los datos guardados con refreshApex, sin recargar la página.",
  },
  {
    title: "Cada estado se informa por separado.",
    text: "«Guardado» corresponde al formulario y «Vista previa actualizada», con su hora, al informe. Si la actualización falla aparece un mensaje, no una confirmación.",
  },
  {
    title: "El diseño se adapta al espacio.",
    text: "Dos columnas en pantallas amplias y paneles apilados en pantallas estrechas; el mapa de temas se contrae para dejar sitio al documento.",
  },
];

export default function NexoDocumentalPage() {
  return (
    <main className="case-page topic-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <SiteHeader active="projects" />
      <article className="article-page">
        <Breadcrumbs items={[{ label: "Proyectos", href: "/proyectos" }, { label: "Nexo Documental" }]} />
        <header className="article-hero">
          <p className="eyebrow"><span /> Caso técnico · Salesforce · LWC</p>
          <h1>Del formulario al informe, sin cambiar de pantalla</h1>
          <p>
            Nexo Documental es una aplicación Salesforce para preparar informes legales a partir de un formulario
            organizado por temas. Esta mejora pone la vista previa del informe junto al formulario: el dato se escribe
            una vez y, después de guardarlo, el informe en pantalla lo refleja solo.
          </p>
          <div className="topic-tags"><span>LWC</span><span>Lightning Message Service</span><span>Apex</span><span>Experiencia de usuario</span></div>
        </header>

        <section className="article-section">
          <h2>La demostración</h2>
          <figure className="case-frame">
            <video controls preload="metadata" playsInline poster={POSTER} aria-label="Demostración: del formulario al informe en Nexo Documental">
              <source src={VIDEO} type="video/mp4" />
            </video>
          </figure>
          <p className="case-row-copy">
            47 segundos con datos ficticios: se cambia el domicilio social en el formulario, se guarda al salir del
            campo y el mismo valor aparece en la vista previa, en el informe borrador y en el PDF.
          </p>
        </section>

        <section className="article-section">
          <h2>El problema</h2>
          <p>
            El informe borrador vivía en otra pestaña del registro. Para comprobar cómo quedaba un dato había que salir
            del formulario, cambiar de pestaña, buscar la sección y volver. Editar y verificar eran dos tareas
            separadas, y en un formulario de 16 bloques eso se repite muchas veces.
          </p>
        </section>

        <section className="article-section">
          <h2>Cómo funciona</h2>
          <ol className="architecture-list">
            {steps.map((step) => (
              <li key={step.title}><strong>{step.title}</strong><span>{step.text}</span></li>
            ))}
          </ol>
        </section>

        <section className="article-section split">
          <div>
            <h2>Decisiones técnicas</h2>
            <p>
              La vista previa muestra lo guardado, no lo que se está escribiendo: no promete actualización por cada
              tecla ni sincronización entre usuarios. Formulario e informe se comunican por un canal de mensajes en vez
              de depender uno del otro, y la vista del abogado conserva sus restricciones sin ampliar permisos.
            </p>
          </div>
          <div>
            <h2>Resultado</h2>
            <p>
              Editar y comprobar pasan a ser un mismo gesto. El valor nuevo coincide en el formulario, en la vista
              previa y en el PDF borrador, y el usuario sabe en todo momento qué se guardó y qué se actualizó.
            </p>
          </div>
        </section>

        <aside className="article-note">
          <strong>Alcance público</strong>
          <p>
            Demostración técnica con datos ficticios en una org de desarrollo. El caso documenta una mejora de
            interacción sobre Nexo Documental, no el desarrollo completo de la aplicación. La vista previa refleja los
            datos guardados; un PDF ya emitido conserva su versión.
          </p>
        </aside>

        <section className="article-sources">
          <h2>Fuentes y referencias</h2>
          <ul>
            <li>
              <a href="https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel.html" target="_blank" rel="noopener noreferrer">Salesforce · Communicate Across the DOM with Lightning Message Service</a>
              <span>Canal de mensajes entre el formulario y la vista previa, sin que un componente dependa del otro.</span>
            </li>
            <li>
              <a href="https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.html" target="_blank" rel="noopener noreferrer">Salesforce · Client-Side Caching of Apex Method Results</a>
              <span>Uso de refreshApex para volver a pedir los datos guardados después de cada aviso.</span>
            </li>
          </ul>
        </section>

        <div className="article-next"><Link href="/proyectos/orion">Ver otro caso: Orion, el asistente que audita lo que dice →</Link></div>
      </article>
      <SiteFooter />
    </main>
  );
}
