import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Mail, Phone } from 'lucide-react';
import { Aparecer, Encabezado, Marco, Video, IR_A_CONTACTO } from './piezas.jsx';
import Terreno from './Terreno.jsx';
import Contacto from './Contacto.jsx';
import { Documentacion, Informes } from './RecorridoInformes.jsx';
import { BandaAgente, BandaHerramientas, ModoRecorrido, ObrasEn3D } from './Suite.jsx';

// La landing (13-dic-2026, tercera vuelta). Matías: «hoy está horrible… fue
// mala idea lo del scroll». La anterior medía ~13 pantallas, secuestraba la
// rueda del mouse en el héroe y mezclaba 13 secciones. Esta se lee en un par de
// minutos y lleva a una sola cosa: pedir la demostración.
//
// Reglas que se mantienen de las vueltas anteriores:
// - Solo cifras con fuente: las de Panorámica salen de la obra cargada en el 4D
//   (9-nov-2026, programa Rev005) y el −12 % de hormigón viene de la landing de
//   Pedro. Si cambian, se cambian acá.
// - Las grabaciones son de la plataforma real (scripts/estudio-4d), con la obra y
//   las personas anónimas («Obra Demo») salvo Panorámica, que Inspira autorizó.
// - Usted, español neutro, sin emojis (íconos Lucide).

// La barra va transparente sobre el video del héroe y se vuelve blanca al bajar.
function Nav() {
  const [abajo, setAbajo] = useState(false);
  useEffect(() => {
    const alMover = () => setAbajo(window.scrollY > window.innerHeight * 0.6);
    alMover();
    window.addEventListener('scroll', alMover, { passive: true });
    return () => window.removeEventListener('scroll', alMover);
  }, []);
  const enlace = abajo ? 'text-tinta-2 hover:text-tinta' : 'text-white/80 hover:text-white';
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${abajo ? 'border-linea bg-white/90 backdrop-blur-md' : 'border-transparent bg-gradient-to-b from-black/45 to-transparent'}`}>
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="Syncroniza, volver al inicio">
          <img src="/syncroniza-isotipo.png" alt="" width={28} height={28} className="h-7 w-7" />
          <span className={`text-[17px] font-semibold tracking-tight transition-colors ${abajo ? 'text-tinta' : 'text-white'}`}>Syncroniza</span>
        </a>
        <ul className="hidden items-center gap-6 text-[15px] lg:flex">
          {[['#obras-3d', 'Obras en 3D'], ['#agente', 'Agente'], ['#recorrido', '360°'], ['#herramientas', '4D'], ['#plataforma', 'Control de obra']].map(([h, t]) => (
            <li key={h}><a className={`transition-colors ${enlace}`} href={h}>{t}</a></li>
          ))}
        </ul>
        <a href={IR_A_CONTACTO} className={`ml-auto inline-flex items-center whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${abajo ? 'bg-marca text-white hover:bg-marca-hover' : 'bg-white text-tinta hover:bg-white/90'}`}>
          <span className="sm:hidden">Demostración</span><span className="hidden sm:inline">Solicitar demostración</span>
        </a>
      </nav>
    </header>
  );
}

// El héroe, segunda vuelta (13-dic-2026). Matías sobre la primera: «la primera
// parte no me gusta nada». Abría con el terreno vacío bajo un cielo gris y el
// título encima de la obra. Ahora es cine, y desde la tercera vuelta (13-dic,
// pedido de Matías) con Mirador de Tobalaba: fachadas y andamios encendidos, sin
// el cierre de faena que cruzaba la calle, luz de tarde y la cámara meciéndose
// en bucle con la obra corrida a la derecha para que el texto no la tape.
function Heroe() {
  // 16-dic-2026 (Pedro): el héroe es el «Recorrido 1» grabado en el 4D: la obra
  // se levanta del terreno a la entrega, con la Curva S y el hormigón al pie.
  // Un solo video en bucle; con movimiento reducido queda el primer cuadro.
  const video = useRef(null);
  useEffect(() => {
    const v = video.current;
    if (v && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.removeAttribute('autoplay');
      v.pause();
    }
  }, []);
  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#0B1220] text-white md:items-center">
      <video
        ref={video}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/4d/heroe-recorrido-inicio.webp"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      >
        {/* Calidad alta (Pedro, 16-dic: «le bajó muchísimo la calidad»): 1920 a ~4,5 Mbps en
            computador; en el celular, AV1 donde se puede (la mitad de peso) y H.264 si no. */}
        <source media="(max-width: 767px)" src="/4d/heroe-recorrido-movil-av1.mp4" type='video/mp4; codecs="av01.0.12M.08"' />
        <source media="(max-width: 767px)" src="/4d/heroe-recorrido-movil.mp4" type="video/mp4" />
        <source src="/4d/heroe-recorrido.mp4" type="video/mp4" />
      </video>
      {/* Velos: el texto se apoya en la izquierda; la obra, a la derecha, queda limpia. */}
      <div aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(6,10,20,0.9)_0%,rgba(6,10,20,0.78)_30%,rgba(6,10,20,0.35)_50%,rgba(6,10,20,0)_66%)] md:block" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#060A14]/70 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 bg-[#060A14]/40 md:hidden" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-4/5 bg-gradient-to-t from-[#060A14] via-[#060A14]/85 to-transparent md:h-1/4 md:via-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8 md:pb-24">
        <div className="max-w-[34rem]">
          <Aparecer as="h1" retraso={80} className="text-[2.7rem] font-semibold leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.6rem]">
            Digitalizamos la obra,
            <span className="block text-white/55">de terreno a gerencia.</span>
          </Aparecer>
          <Aparecer as="p" retraso={160} className="mt-7 text-lg leading-relaxed text-white/75">
            El terreno reporta por WhatsApp. Syncroniza lo convierte en avance sobre el modelo 4D,
            plazo y costo comparados con lo programado, compromisos de la semana y costos con
            iConstruye. La gerencia ve el estado real de cada obra cada semana, sin consolidar planillas.
          </Aparecer>
          <Aparecer retraso={240} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={IR_A_CONTACTO} className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[15px] font-semibold text-tinta transition-colors hover:bg-white/90">
              Solicitar demostración <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href="#obras-3d" className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur transition-colors hover:bg-white/20">
              Ver las obras en 3D
            </a>
          </Aparecer>
        </div>
      </div>

    </section>
  );
}

function EnObra() {
  // Al final, como dato de confianza (Pedro, 16-dic-2026): arriba no era su lugar.
  return (
    <section aria-label="Confían en Syncroniza" className="border-t border-linea">
      <div className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-8">
        <Aparecer>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-tinta-4">Confían en Syncroniza</p>
          <img src="/logo-inspira.png" alt="Constructora Inspira" width={900} height={212} className="mx-auto mt-6 h-9 w-auto" />
        </Aparecer>
      </div>
    </section>
  );
}

// Cada bloque del producto: texto a un lado, la grabación al otro, alternando.
// Si trae varias tomas, unas pestañas chicas cambian el video.
function Bloque({ id, sobretitulo, titulo, bajada, puntos, tomas, cifra, invertido, medio }) {
  const [activa, setActiva] = useState(0);
  const toma = tomas?.[activa];
  return (
    <div id={id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div className={`lg:col-span-5 ${invertido ? 'lg:order-2' : ''}`}>
        <Aparecer as="p" className="sobretitulo">{sobretitulo}</Aparecer>
        <Aparecer as="h3" retraso={60} className="mt-3 text-2xl font-semibold tracking-tight text-tinta sm:text-[2rem] sm:leading-tight">{titulo}</Aparecer>
        <Aparecer as="p" retraso={100} className="mt-4 text-[17px] leading-relaxed text-tinta-3">{bajada}</Aparecer>
        <Aparecer as="ul" retraso={140} className="mt-6 space-y-3">
          {puntos.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-tinta-2">
              <Check size={18} className="mt-[3px] shrink-0 text-marca" aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </Aparecer>
        {cifra && (
          <Aparecer retraso={180} className="mt-7 flex items-center gap-4 rounded-xl border border-linea bg-niebla px-5 py-4">
            <span className="whitespace-nowrap text-3xl font-semibold tabular-nums text-[#15803D]">{cifra.valor}</span>
            <span className="text-[15px] font-medium leading-snug text-tinta-2">{cifra.texto}</span>
          </Aparecer>
        )}
      </div>
      <Aparecer retraso={120} className={`lg:col-span-7 ${invertido ? 'lg:order-1' : ''}`}>
        {medio || (
          <>
            {tomas.length > 1 && (
              <div role="tablist" aria-label={`Vistas de ${sobretitulo}`} className="mb-4 flex flex-wrap gap-2">
                {tomas.map((t, i) => (
                  <button
                    key={t.nombre}
                    role="tab"
                    type="button"
                    aria-selected={i === activa}
                    onClick={() => setActiva(i)}
                    className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${i === activa ? 'bg-tinta text-white' : 'bg-niebla text-tinta-2 hover:bg-linea'}`}
                  >
                    {t.nombre}
                  </button>
                ))}
              </div>
            )}
            <Marco direccion={toma.direccion} oscuro={toma.oscuro}>
              <Video src={toma.video} poster={toma.poster} etiqueta={`${sobretitulo}: ${toma.nombre}`} />
            </Marco>
          </>
        )}
      </Aparecer>
    </div>
  );
}

// Control de obra: el corazón del día a día (curvas, costos, hormigón,
// terminaciones) y el canal de terreno que lo alimenta. Fondo claro; los
// servicios interactivos vienen después, cada uno en su banda de color.
function ControlDeObra() {
  return (
    <section className="border-t border-linea bg-niebla">
      <div className="mx-auto max-w-6xl space-y-24 px-5 py-24 sm:space-y-28 sm:px-8 sm:py-28">
        <Bloque
          id="plataforma"
          sobretitulo="Valor ganado"
          titulo="Control de costo y plazo con valor ganado."
          bajada="El valor ganado se calcula con el avance reportado desde terreno en cada corte semanal, no con estimaciones. Valor planificado, valor ganado y costo real sobre un mismo eje permiten detectar desviaciones semanas antes del cierre."
          puntos={[
            'Curva S, SPI, CPI y atraso en días, calculados desde el programa de la obra.',
            'Presupuesto, gastado y resultado proyectado por centro de costo, con facturas y órdenes de compra de iConstruye.',
            'Hormigón despachado versus registrado, y terminaciones por unidad.',
          ]}
          tomas={[
            { nombre: 'Curva S', video: '/co/curva-s.mp4', poster: '/co/curva-s.webp', direccion: 'syncronizaco.cl · Curva S' },
            { nombre: 'Costos', video: '/co/costos.mp4', poster: '/co/costos.webp', direccion: 'syncronizaco.cl · Costos' },
            { nombre: 'Avance semanal', video: '/co/semanal.mp4', poster: '/co/semanal.webp', direccion: 'syncronizaco.cl · Avance por semana' },
            { nombre: 'Hormigón', video: '/co/hormigon.mp4', poster: '/co/hormigon.webp', direccion: 'syncronizaco.cl · Hormigón' },
            { nombre: 'Terminaciones', video: '/co/terminaciones.mp4', poster: '/co/terminaciones.webp', direccion: 'syncronizaco.cl · Terminaciones' },
          ]}
        />
        <Bloque
          id="terreno"
          invertido
          sobretitulo="Terreno digital"
          titulo="Reporte de terreno por WhatsApp."
          bajada="Fotografías, audios y guías de despacho llegan por WhatsApp y alimentan el avance real, sin instalar nada en terreno."
          puntos={[
            'Fotografías clasificadas por elemento y ubicación.',
            'Audios transcritos y guías de hormigón leídas desde la foto, con confirmación en el chat.',
            'Restricciones registradas desde el chat, directamente en el Last Planner.',
          ]}
          medio={<Terreno />}
        />
      </div>
    </section>
  );
}

const PREGUNTAS = [
  ['¿Hay que remodelar o reprogramar la obra?', 'No. Se usan el modelo IFC exportado desde Revit y el programa de MS Project que la oficina técnica ya tiene vigentes.'],
  ['¿El equipo de terreno tiene que instalar algo?', 'No. Reporta por WhatsApp, como ya lo hace: fotografías, audios y guías de despacho. La plataforma ordena esa información.'],
  ['¿Se integra con iConstruye?', 'Sí. Las facturas y órdenes de compra de iConstruye alimentan el control de costos por centro de costo, sin digitar.'],
  ['¿Se puede comenzar con un solo módulo?', 'Sí. La implementación es por módulo (por ejemplo, Last Planner o control de hormigón) y el piloto se acota a una obra.'],
];

function Preguntas() {
  return (
    <section id="preguntas" className="border-t border-linea bg-niebla">
      <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8 sm:py-28">
        <Encabezado centrado sobretitulo="Preguntas frecuentes" titulo="Preguntas sobre la implementación." />
        <div className="mt-12 divide-y divide-linea rounded-xl border border-linea bg-white">
          {PREGUNTAS.map(([p, r]) => (
            <details key={p} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-semibold text-tinta [&::-webkit-details-marker]:hidden">
                {p}
                <ChevronDown size={18} className="shrink-0 text-tinta-4 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-tinta-3">{r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pie() {
  return (
    <footer className="border-t border-linea">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-[15px] text-tinta-3 sm:flex-row sm:items-center sm:px-8">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="Syncroniza, volver al inicio">
          <img src="/syncroniza-isotipo.png" alt="" width={24} height={24} className="h-6 w-6" />
          <span className="font-semibold text-tinta">Syncroniza</span>
        </a>
        <nav aria-label="Pie" className="flex flex-wrap gap-x-6 gap-y-2 sm:ml-8">
          <a className="hover:text-tinta" href="#obras-3d">Obras en 3D</a>
          <a className="hover:text-tinta" href="/tutoriales">Tutoriales</a>
          <a className="hover:text-tinta" href="#recorrido">Recorrido 360°</a>
          <a className="inline-flex items-center gap-1.5 hover:text-tinta" href="mailto:contacto@syncroniza.cl"><Mail size={15} aria-hidden="true" />contacto@syncroniza.cl</a>
          <a className="inline-flex items-center gap-1.5 hover:text-tinta" href="tel:+56975114550"><Phone size={15} aria-hidden="true" />+56 9 7511 4550</a>
        </nav>
        <p className="sm:ml-auto">Santiago, Chile · © 2026 Syncroniza</p>
      </div>
    </footer>
  );
}

export default function Pagina() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow">Saltar al contenido</a>
      <Nav />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Heroe />
        <ObrasEn3D />
        <BandaAgente />
        <ModoRecorrido />
        <BandaHerramientas />
        <ControlDeObra />
        <Informes />
        <Documentacion />
        <Preguntas />
        <EnObra />
        <Contacto />
      </main>
      <Pie />
    </>
  );
}

