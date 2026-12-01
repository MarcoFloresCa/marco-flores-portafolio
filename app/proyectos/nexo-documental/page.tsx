import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, SiteFooter, SiteHeader } from "../../../components/SiteChrome";
import { createPageMetadata } from "../../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Nexo Documental · Gestión de expedientes legales en Salesforce",
  description:
    "Caso de Marco Flores: gestión de estudios legales en Salesforce con repositorio documental, formularios por encargo, roles, dashboard, SLA e informes. Capturas y demostración con datos ficticios.",
  path: "/proyectos/nexo-documental",
  type: "article",
});

const VIDEO = "/videos/nexo-documental-formulario-informe.mp4";
const POSTER = "/videos/nexo-documental-poster.jpg";
const DASHBOARD = "/images/nexo-documental/panel-general.jpg";
const FORMULARIO = "/images/nexo-documental/formulario-informe.jpg";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Nexo Documental: el estudio legal, de principio a fin",
  description:
    "Gestión de expedientes legales en Salesforce: documentos reutilizables por entidad, cinco tipos de encargo, responsabilidades por rol, seguimiento de plazos y emisión de informes.",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  author: { "@id": "https://marcoflores.cl/#marco-flores" },
  mainEntityOfPage: "https://marcoflores.cl/proyectos/nexo-documental",
  image: ["https://marcoflores.cl" + DASHBOARD, "https://marcoflores.cl" + FORMULARIO],
  video: {
    "@type": "VideoObject",
    name: "Nexo Documental · Del formulario al informe",
    description:
      "Demostración con datos ficticios: se edita el domicilio en el formulario, se guarda y el mismo valor aparece en la vista previa, el informe borrador y el PDF.",
    thumbnailUrl: "https://marcoflores.cl" + POSTER,
    contentUrl: "https://marcoflores.cl" + VIDEO,
    uploadDate: "2026-12-01",
    duration: "PT47S",
  },
};

const modules = [
  {
    number: "01", title: "Repositorio documental por entidad",
    text: "Los antecedentes pertenecen a la entidad y pueden reutilizarse en nuevos encargos. Cada expediente conserva los documentos seleccionados y su versión, para evitar pedir otra vez lo que ya existe y saber con qué se hizo el estudio.",
  },
  {
    number: "02", title: "Checklist según el estudio",
    text: "La documentación requerida cambia con el tipo de encargo. El checklist muestra qué falta, qué se recibió y qué requiere corrección antes de avanzar; adjuntar un archivo y confirmar su archivado son pasos distintos.",
  },
  {
    number: "03", title: "Formularios que comparten el mismo modelo",
    text: "Sociedad, representantes, instrumentos, inmuebles y poderes se organizan en bloques reutilizables. Cada tipo de estudio presenta los que necesita, manteniendo el vínculo entre los datos del expediente y el informe que se prepara.",
  },
  {
    number: "04", title: "Poderes y evaluación de firmantes",
    text: "El abogado puede contrastar un acto con los poderes, las facultades, las reglas de firma y sus límites. El motor propone un resultado y hace visible la información insuficiente; la confirmación y su fundamento quedan en manos del profesional.",
  },
  {
    number: "05", title: "Reparos, responsables e historial",
    text: "Una devolución identifica qué debe corregirse y quién debe responder. Las rondas y los cambios de etapa conservan su historia, para retomar el encargo con contexto y distinguir un antecedente faltante de una corrección del informe.",
  },
  {
    number: "06", title: "Informe y cierre con respaldo",
    text: "El borrador permite revisar; el oficial conserva una emisión y un archivo concretos. En la versión de demostración, el cierre exige el PDF oficial vigente y archivado en Salesforce Files: una descarga de borrador no reemplaza esa validación.",
  },
];

const studies = [
  { title: "Informe Legal", text: "Sociedad, administración, apoderados, facultades y conclusión del estudio." },
  { title: "Actualización de Informe Legal", text: "Un encargo nuevo enlazado al anterior, con información que debe volver a revisarse." },
  { title: "Estudio de Títulos", text: "Propiedad y derechos de agua: titulares, cadena de títulos, gravámenes, certificados y observaciones." },
  { title: "Delegación de Poderes", text: "Instrumentos, partes, facultades delegadas, condiciones y reglas de actuación." },
  { title: "Redacción de Hipoteca", text: "Partes, inmueble, títulos, obligación, garantías, cláusulas e instrucciones." },
];

const roles = [
  { title: "Comercial", text: "Abre el encargo, aporta antecedentes y responde reparos. Consulta el trabajo de su cartera y el resultado final." },
  { title: "Revisión y validación", text: "Revisa la documentación, asigna al abogado y al responsable, valida el informe y gestiona el cierre." },
  { title: "Abogado interno o externo", text: "Trabaja sobre sus encargos asignados, revisa los documentos, completa el estudio y entrega el informe en una vista propia." },
  { title: "Administración del flujo", text: "Atiende incidencias, reasigna responsables y corrige el recorrido con los permisos de administración correspondientes." },
];

const flow = [
  { title: "Solicitud", text: "Entidad, tipo de estudio y antecedentes." },
  { title: "Revisión", text: "Documentos suficientes y responsable asignado." },
  { title: "Estudio legal", text: "Análisis y formulario del abogado." },
  { title: "Validación", text: "Revisión del resultado y sus observaciones." },
  { title: "Cierre", text: "Informe oficial vigente y archivado." },
];

export default function NexoDocumentalPage() {
  return (
    <main className="case-page topic-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <SiteHeader active="projects" />
      <article className="article-page nexo-case">
        <Breadcrumbs items={[{ label: "Proyectos", href: "/proyectos" }, { label: "Nexo Documental" }]} />
        <header className="article-hero">
          <p className="eyebrow"><span /> Nexo Documental · Salesforce · Gestión legal</p>
          <h1>El estudio legal, de principio a fin</h1>
          <p>
            Documentos, personas y decisiones conectados en un mismo expediente. Nexo Documental reúne la solicitud,
            el estudio del abogado, la revisión y el informe final en Salesforce, con un recorrido visible para cada rol.
          </p>
          <div className="topic-tags"><span>Repositorio documental</span><span>Flujo por roles</span><span>Dashboard y SLA</span><span>Estudios e informes</span></div>
          <nav className="nexo-section-nav" aria-label="Contenido del caso Nexo Documental">
            <a href="#solucion">La solución</a><a href="#tipos-de-estudio">Tipos de estudio</a><a href="#roles">Roles</a><a href="#demostracion">Ver demostración</a>
          </nav>
        </header>

        <section className="nexo-outcomes" aria-label="Valor de la solución">
          <div><span>Centralizar</span><strong>Un expediente con su respaldo</strong><p>Antecedentes reutilizables, versiones e informes vinculados.</p></div>
          <div><span>Coordinar</span><strong>Saber a quién le toca actuar</strong><p>Responsable, etapa, reparos y pendientes en el mismo recorrido.</p></div>
          <div><span>Priorizar</span><strong>Ver dónde se acumula el trabajo</strong><p>Encargos abiertos, plazos superados e informes por vencer.</p></div>
        </section>

        <section className="article-section nexo-wide" aria-labelledby="dashboard-title">
          <p className="section-kicker">La operación a la vista</p>
          <h2 id="dashboard-title">Saber qué requiere atención</h2>
          <p>
            El dashboard de seguimiento permite pasar del resumen al encargo: tarjetas de OT abiertas, SLA vencido,
            reparos e informes por vencer; distribución por etapa, vía y carga de trabajo. Al seleccionar una tarjeta
            o una categoría, la lista se filtra para investigar el detalle disponible para ese perfil.
          </p>
          <figure className="nexo-shot">
            <a href={DASHBOARD} target="_blank" rel="noopener noreferrer" aria-label="Ampliar captura del dashboard de Nexo Documental">
              <Image src={DASHBOARD} alt="Dashboard de Nexo Documental con indicadores de encargos, plazos, reparos y distribución de carga de trabajo" width={1620} height={825} sizes="(max-width: 640px) calc(100vw - 40px), 960px" unoptimized />
            </a>
            <figcaption>Captura de la versión de demostración. Las cifras corresponden a expedientes ficticios, no a resultados de una operación real. Selecciona la imagen para ampliarla.</figcaption>
          </figure>
        </section>

        <section className="article-section" id="solucion">
          <p className="section-kicker">El problema y el aporte</p>
          <h2>El informe es el resultado de un proceso</h2>
          <p>
            Preparar un estudio legal implica reunir documentos, comprobar su vigencia, asignar trabajo, resolver
            observaciones y revisar el resultado. Cuando esas tareas quedan separadas, reconstruir qué falta, quién
            tiene el encargo y qué versión se está revisando se vuelve parte del trabajo.
          </p>
          <p>
            La solución conecta ese recorrido. El equipo puede consultar los antecedentes del expediente, continuar
            desde una devolución y llegar al informe oficial conservando responsables, versiones e historial.
          </p>
        </section>

        <section className="article-section nexo-wide" aria-labelledby="modules-title">
          <h2 id="modules-title">Qué reúne la solución</h2>
          <div className="nexo-modules">
            {modules.map((module) => (
              <article key={module.number}><span className="section-kicker">{module.number}</span><h3>{module.title}</h3><p>{module.text}</p></article>
            ))}
          </div>
        </section>

        <section className="article-section nexo-wide" id="tipos-de-estudio">
          <h2>Cinco tipos de encargo, una base común</h2>
          <p>La orden de trabajo (OT) determina el formulario y los antecedentes que se necesitan. El repositorio y el recorrido se comparten; el contenido se adapta al estudio.</p>
          <dl className="nexo-studies">
            {studies.map((study) => <div key={study.title}><dt>{study.title}</dt><dd>{study.text}</dd></div>)}
          </dl>
        </section>

        <section className="article-section nexo-wide" id="roles">
          <h2>Una experiencia según la responsabilidad</h2>
          <p>
            Cada perfil tiene una vista y acciones acordes a su trabajo. Los permisos y la asignación del encargo
            controlan el acceso; el abogado consulta sus OT asignadas y Comercial trabaja sobre su cartera.
          </p>
          <div className="nexo-roles">
            {roles.map((role) => <article key={role.title}><h3>{role.title}</h3><p>{role.text}</p></article>)}
          </div>
          <p>La revisión fiscal interviene con los permisos asignados. La validación final distingue a quien entrega el estudio de quien lo revisa.</p>
        </section>

        <section className="article-section nexo-wide" aria-labelledby="flow-title">
          <h2 id="flow-title">Del pedido al cierre, con posibilidad de corregir</h2>
          <ol className="nexo-flow">
            {flow.map((step, index) => <li key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step.title}</strong><p>{step.text}</p></li>)}
          </ol>
          <p>
            Los reparos devuelven el trabajo a la persona correspondiente y conservan sus rondas. El seguimiento de
            SLA mide plazos por etapa en horas hábiles, con objetivos configurables, para detectar dónde se está
            demorando un encargo y consultar su bitácora.
          </p>
        </section>

        <section className="article-section nexo-wide" id="demostracion">
          <p className="section-kicker">Una función dentro del recorrido</p>
          <h2>Del formulario al informe, sin cambiar de pantalla</h2>
          <p>
            Una vez asignado el estudio, el abogado necesita comprobar cómo se reflejan sus datos en el documento.
            Esta mejora sitúa el informe junto al formulario: después de guardar, la vista previa se actualiza sin
            cambiar de pestaña ni copiar el dato a mano.
          </p>
          <figure className="nexo-shot">
            <a href={FORMULARIO} target="_blank" rel="noopener noreferrer" aria-label="Ampliar captura del formulario y el informe de Nexo Documental">
              <Image src={FORMULARIO} alt="Formulario guardado e informe de sociedad mostrando el mismo domicilio ficticio, uno al lado del otro" width={1050} height={444} sizes="(max-width: 640px) calc(100vw - 40px), 960px" loading="lazy" unoptimized />
            </a>
            <figcaption>La misma información en el editor y en el borrador. Captura real de la demostración con datos ficticios.</figcaption>
          </figure>
          <figure className="case-frame nexo-video">
            <video controls preload="metadata" playsInline poster={POSTER} aria-label="Demostración: del formulario al informe en Nexo Documental">
              <source src={VIDEO} type="video/mp4" />
            </video>
          </figure>
          <p>
            En 47 segundos se cambia un domicilio ficticio, se confirma el guardado y se comprueba el resultado.
            «Guardado» y «Vista previa actualizada» son estados distintos: si la actualización falla, se informa.
            Un PDF ya emitido conserva su versión.
          </p>
          <details className="nexo-technical">
            <summary>Cómo se conecta el formulario con la vista previa</summary>
            <p>
              El guardado persiste mediante Apex y publica un aviso por Lightning Message Service. El componente
              suscrito vuelve a consultar los datos con refreshApex. Así se comprueba lo guardado, sin prometer
              sincronización entre usuarios ni actualización por cada tecla.
            </p>
          </details>
        </section>

        <section className="article-section split">
          <div>
            <h2>La ingeniería detrás del proceso</h2>
            <p>
              Lightning Web Components para las vistas de trabajo; Apex para permisos, transiciones y validaciones;
              Custom Metadata para catálogos y objetivos de plazo; Salesforce Files y PDF nativo para los documentos
              de esta demostración. Las decisiones de negocio también se comprueban en el servidor.
            </p>
          </div>
          <div>
            <h2>Mi trabajo en el caso</h2>
            <p>
              Mi participación en el desarrollo y la adaptación de esta solución combina modelo de datos, lógica de
              proceso e interfaz. El trabajo que muestro conecta el expediente y sus roles con la experiencia de
              preparar, revisar y seguir un informe.
            </p>
          </div>
        </section>

        <aside className="article-note">
          <strong>Qué muestra esta versión</strong>
          <p>
            Nexo Documental es la versión de demostración de un proyecto de gestión legal, con nombre y datos
            ficticios en una org de desarrollo. Se documentan las funcionalidades presentes en esa adaptación;
            no el desarrollo completo de la aplicación como una creación independiente.
          </p>
          <p>
            El archivado y la emisión de PDF funcionan dentro de Salesforce. Las integraciones externas y las
            notificaciones están desactivadas en esta instalación. Las pantallas muestran el proceso y sus controles;
            la evaluación técnica de firmantes requiere la revisión y el criterio del abogado.
          </p>
        </aside>

        <section className="article-sources">
          <h2>Referencias técnicas de la demostración</h2>
          <ul>
            <li>
              <a href="https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel.html" target="_blank" rel="noopener noreferrer">Salesforce · Lightning Message Service</a>
              <span>Comunicación entre el formulario y la vista previa.</span>
            </li>
            <li>
              <a href="https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.html" target="_blank" rel="noopener noreferrer">Salesforce · Client-Side Caching of Apex Method Results</a>
              <span>Consulta de los datos guardados con refreshApex.</span>
            </li>
          </ul>
        </section>

        <div className="article-next"><Link href="/proyectos/orion">Ver otro caso: Orion, el asistente que audita lo que dice →</Link></div>
      </article>
      <SiteFooter />
    </main>
  );
}
