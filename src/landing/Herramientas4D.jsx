import { useState } from 'react';
import Revelar from './Revelar.jsx';
import VideoBucle from './VideoBucle.jsx';

// «El 4D de verdad» (9-nov-2026, Matías: «esos videos son viejos, hoy
// Syncroniza 4D tiene muchas nuevas herramientas»). Cuatro herramientas del
// visor actual grabadas con Panorámica (scripts/estudio-4d/grabar-clip.mjs),
// cada una en su pestaña. Al lado de «Pruébalo tú», que es la torre de
// ejemplo: esto es el producto con una obra real.
const HERRAMIENTAS = [
  {
    id: 'hormigon-4d', video: 'hormigon', pestaña: 'Curva S de hormigón',
    titulo: 'Cuánto hormigón se programó y cuánto llegó.',
    texto: 'Los m³ del modelo para cada semana frente a las guías de despacho validadas, por ciclo y por día. Las diferencias se ven en la semana, no a fin de mes.',
  },
  {
    id: 'last-planner-4d', video: 'last-planner', pestaña: 'Last Planner',
    titulo: 'La semana se arma sobre el modelo.',
    texto: 'Cada frente se pinta por día y el 4D calcula al instante el hormigón, el moldaje y el fierro. Con eso se pide el hormigón y se llega preparado a la reunión semanal.',
  },
  {
    id: 'observaciones-4d', video: 'observaciones', pestaña: 'Observaciones',
    titulo: 'Un problema en terreno, marcado donde ocurre.',
    texto: 'La observación queda en el elemento del modelo, con foto y responsable, y con un clic pasa a ser una restricción del Last Planner.',
  },
  {
    id: 'cubicacion-4d', video: 'cubicacion', pestaña: 'Cubicación',
    titulo: 'Cubicar es seleccionar.',
    texto: 'Se marca un área del modelo y aparecen el hormigón, el moldaje y el fierro, separados por tipo de elemento.',
  },
];

export default function Herramientas4D() {
  const [activa, setActiva] = useState(HERRAMIENTAS[0].id);
  const h = HERRAMIENTAS.find((x) => x.id === activa);
  return (
    <section id="herramientas" aria-label="Herramientas de Syncroniza 4D" className="border-t border-white/10 bg-negro">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-12 sm:py-28">
        <Revelar as="p" className="text-[13px] font-semibold uppercase tracking-[0.14em] text-iso-sky">Syncroniza 4D</Revelar>
        <Revelar as="h2" retraso={80} className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
          El 4D que se usa en la reunión semanal.
        </Revelar>
        <Revelar as="p" retraso={140} className="mt-5 max-w-2xl text-lg leading-relaxed text-white/60">
          No es una maqueta para la presentación: con él se planifica la semana, se cubica y se
          controla el hormigón. Las grabaciones son de una obra en ejecución.
        </Revelar>

        <div role="tablist" aria-label="Herramientas del 4D" className="sin-barra -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {HERRAMIENTAS.map((x) => (
            <button key={x.id} id={x.id} role="tab" type="button" aria-selected={x.id === activa} onClick={() => setActiva(x.id)}
              className={`shrink-0 rounded-full border px-4 py-2 text-[14px] font-semibold transition ${x.id === activa ? 'border-white bg-white text-black' : 'border-white/15 text-white/70 hover:border-white/40 hover:text-white'}`}>
              {x.pestaña}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-labelledby={h.id} className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4 lg:pt-4">
            <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">{h.titulo}</h3>
            <p className="mt-5 text-[15.5px] leading-relaxed text-white/65">{h.texto}</p>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
              <VideoBucle
                key={h.video}
                src={`/4d/herramientas/${h.video}.mp4`}
                poster={`/4d/herramientas/${h.video}.webp`}
                ancho={1280}
                alto={720}
                etiqueta={`${h.pestaña} en Syncroniza 4D, con la obra Panorámica`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
