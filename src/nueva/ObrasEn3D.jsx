import { useState } from 'react';
import { Rotate3d } from 'lucide-react';

// Las obras en 3D (16-dic-2026, Pedro: «tan bien como en la app, con la
// herramienta de elementos para ir viendo por piso»). Es el MISMO visor 4D en
// modo vitrina (www.syncroniza4d.cl/?vitrina=<obra>): sin sesión, solo el modelo,
// su entorno y el panel Elementos. El backend entrega solo la geometría y los
// niveles de las obras de su lista blanca (S4D_VITRINA). Se carga recién al
// apretar «Ver»: los modelos pesan.
const VISOR = 'https://www.syncroniza4d.cl/?vitrina=';
const OBRAS = [
  { id: 'panoramica', nombre: 'Panorámica', constructora: 'Constructora Inspira' },
  { id: 'mirador', nombre: 'Mirador de Tobalaba', constructora: '' },
];

export default function ObrasEn3D() {
  const [activa, setActiva] = useState(OBRAS[0].id);
  const [abierta, setAbierta] = useState(null);
  const obra = OBRAS.find((o) => o.id === activa);
  return (
    <section id="obras-3d" aria-labelledby="obras-3d-titulo" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28">
      <p className="sobretitulo">Obras en Syncroniza</p>
      <h2 id="obras-3d-titulo" className="titulo-seccion mt-3">Nuestras obras en 3D.</h2>
      <div role="tablist" aria-label="Obras" className="mt-8 flex flex-wrap gap-2">
        {OBRAS.map((o) => (
          <button key={o.id} role="tab" type="button" aria-selected={o.id === activa} onClick={() => setActiva(o.id)}
            className={`rounded-full border px-4 py-2 text-[14px] font-semibold transition ${o.id === activa ? 'border-tinta bg-tinta text-white' : 'border-linea text-tinta-2 hover:border-tinta-3'}`}>
            {o.nombre}
          </button>
        ))}
      </div>
      <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-linea bg-[#0B1220] sm:aspect-[16/9]">
        {abierta === obra.id ? (
          <iframe key={obra.id} src={VISOR + obra.id} title={`Modelo 4D de la obra ${obra.nombre}`}
            allow="fullscreen" className="absolute inset-0 h-full w-full border-0" />
        ) : (
          <button type="button" onClick={() => setAbierta(obra.id)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white transition-colors hover:bg-white/5">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-tinta shadow-md"><Rotate3d size={26} aria-hidden="true" /></span>
            <span className="text-[17px] font-semibold">Ver {obra.nombre} en 3D</span>
            {obra.constructora && <span className="text-sm text-white/60">{obra.constructora}</span>}
          </button>
        )}
      </div>
      <p className="mt-3 text-sm text-tinta-3">El modelo de la obra en Syncroniza 4D: gírelo, acérquese y recorra piso por piso desde «Elementos».</p>
    </section>
  );
}
