import { useState } from 'react';
import { Aparecer, Video } from './piezas.jsx';

// Modo recorrido e informes (16-dic-2026, Pedro: «habría que incluir que también
// hacemos informes… deberíamos poner el modo recorrido»). Grabaciones y páginas
// reales de Panorámica; del informe solo las páginas sin nombres de personas.

export function ModoRecorrido() {
  return (
    <section id="recorrido" aria-labelledby="recorrido-titulo" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Aparecer as="p" className="sobretitulo">Modo recorrido</Aparecer>
          <Aparecer as="h2" id="recorrido-titulo" retraso={60} className="titulo-seccion mt-3">Recorrido 360° desde el modelo.</Aparecer>
          <Aparecer as="p" retraso={120} className="bajada mt-5">
            En el modelo se selecciona el edificio o la casa y luego el piso, y se accede a la fotografía 360° de ese lugar, registrada semana a semana en el mismo punto.
          </Aparecer>
        </div>
        <Aparecer retraso={120} className="lg:col-span-8">
          <Video src="/4d/recorrido-360.mp4" poster="/4d/recorrido-360.webp" etiqueta="Modo recorrido en Syncroniza 4D" />
        </Aparecer>
      </div>
    </section>
  );
}

const PAGINAS = [
  { src: '/informes/lp-1.webp', nombre: 'Tablero de la semana' },
  { src: '/informes/lp-2.webp', nombre: 'Actividades de la semana' },
  { src: '/informes/lp-3.webp', nombre: 'Ubicación por día' },
  { src: '/informes/lp-4.webp', nombre: 'Registro fotográfico por actividad' },
];

const OTROS = [
  ['Informe de Last Planner', 'En PDF y por WhatsApp a todo el equipo al cerrar la reunión.'],
  ['Informe semanal', 'Curva S, plazo y compromisos de la semana, por WhatsApp.'],
  ['Hormigón', 'Despachado versus registrado, por semana, piso y ciclo, en Excel.'],
  ['Costos', 'Centros de costo por familia, en Excel y PDF.'],
];

export function Informes() {
  const [activa, setActiva] = useState(0);
  const p = PAGINAS[activa];
  return (
    <section id="informes" aria-labelledby="informes-titulo" className="border-y border-linea bg-niebla">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Aparecer as="p" className="sobretitulo">Informes</Aparecer>
        <Aparecer as="h2" id="informes-titulo" retraso={60} className="titulo-seccion mt-3">Informes semanales automatizados.</Aparecer>
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <Aparecer retraso={120} className="lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-linea bg-white shadow-sm">
              <img src={p.src} alt={`Informe de Last Planner de Panorámica: ${p.nombre}`} loading="lazy" className="block w-full" />
            </div>
            <div role="tablist" aria-label="Páginas del informe" className="mt-4 flex flex-wrap gap-2">
              {PAGINAS.map((x, i) => (
                <button key={x.src} role="tab" type="button" aria-selected={i === activa} onClick={() => setActiva(i)}
                  className={`rounded-full border px-3.5 py-1.5 text-[14px] font-medium transition ${i === activa ? 'border-tinta bg-tinta text-white' : 'border-linea bg-white text-tinta-2 hover:border-tinta-3'}`}>
                  {x.nombre}
                </button>
              ))}
            </div>
          </Aparecer>
          <Aparecer as="ul" retraso={180} className="space-y-6 lg:col-span-4">
            {OTROS.map(([t, d]) => (
              <li key={t}>
                <p className="text-[16px] font-semibold text-tinta">{t}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-tinta-3">{d}</p>
              </li>
            ))}
          </Aparecer>
        </div>
      </div>
    </section>
  );
}

// Documentación de la obra (16-dic-2026, Pedro: «mencionar que tenemos un apartado
// cloud para que pongan archivos en común»). Es la pantalla Documentación del MVP,
// la misma que se abre desde el 4D.
const DOCUMENTOS = [
  'Carpetas por obra, con permisos por carpeta para cada persona del equipo.',
  'Búsqueda por nombre y por contenido de los archivos.',
  'Vista previa de planos, fotografías y documentos sin descargarlos.',
  'Historial de versiones de cada archivo.',
];

export function Documentacion() {
  return (
    <section id="documentacion" aria-labelledby="documentacion-titulo" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Aparecer as="p" className="sobretitulo">Documentación</Aparecer>
          <Aparecer as="h2" id="documentacion-titulo" retraso={60} className="titulo-seccion mt-3">Repositorio documental de la obra.</Aparecer>
          <Aparecer as="p" retraso={120} className="bajada mt-5">
            Planos, contratos, especificaciones y fotografías en un solo lugar, disponibles para todas las
            personas con acceso a la obra, desde la plataforma y desde el modelo 4D.
          </Aparecer>
          <Aparecer as="ul" retraso={180} className="mt-8 space-y-3">
            {DOCUMENTOS.map((t) => (
              <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-tinta-2">
                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-marca" aria-hidden="true" />{t}
              </li>
            ))}
          </Aparecer>
        </div>
        {/* El tutorial de Documentación (DOC-01), con los nombres del equipo difuminados. */}
        <Aparecer retraso={120} className="lg:col-span-7">
          <Video src="/tutoriales/DOC-01.mp4" poster="/tutoriales/DOC-01.webp" etiqueta="Tutorial de Documentación en Syncroniza" audio />
        </Aparecer>
      </div>
    </section>
  );
}
