import { useEffect, useRef, useState } from 'react';
import { Rotate3d } from 'lucide-react';

// Las obras en 3D (16-dic-2026, Pedro: «ejemplos de nuestras obras, abiertos,
// para que puedan verlas en un visor simple»). El modelo (~5 MB) se baja recién
// cuando la persona aprieta «Ver en 3D»: no pesa en la carga de la página.
const OBRAS = [
  { id: 'panoramica', nombre: 'Panorámica', constructora: 'Constructora Inspira', glb: '/obras/panoramica.glb' },
];

function Visor({ obra }) {
  const lienzo = useRef(null);
  const [estado, setEstado] = useState('cargando');
  const [avance, setAvance] = useState(0);
  useEffect(() => {
    let soltar = () => {};
    let vivo = true;
    setEstado('cargando'); setAvance(0);
    import('./visor-obra.js').then(({ montarVisor }) => {
      if (!vivo || !lienzo.current) return;
      soltar = montarVisor(lienzo.current, obra.glb, {
        alAvance: (p) => vivo && setAvance(p),
        alListo: () => vivo && setEstado('listo'),
        alError: () => vivo && setEstado('error'),
      });
    }).catch(() => vivo && setEstado('error'));
    return () => { vivo = false; soltar(); };
  }, [obra.glb]);
  return (
    <>
      <canvas ref={lienzo} className="absolute inset-0 h-full w-full touch-none" aria-label={`Modelo 3D de la obra ${obra.nombre}`} />
      {estado !== 'listo' && (
        <div className="absolute inset-0 flex items-center justify-center text-[15px] text-tinta-3">
          {estado === 'error' ? 'No se pudo cargar el modelo.' : `Cargando la obra… ${Math.round(avance * 100)} %`}
        </div>
      )}
    </>
  );
}

export default function ObrasEn3D() {
  const [activa, setActiva] = useState(OBRAS[0].id);
  const [abierto, setAbierto] = useState(false);
  const obra = OBRAS.find((o) => o.id === activa);
  return (
    <section id="obras-3d" aria-labelledby="obras-3d-titulo" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      <p className="sobretitulo">Obras en Syncroniza</p>
      <h2 id="obras-3d-titulo" className="titulo-seccion mt-3">Nuestras obras en 3D</h2>
      {OBRAS.length > 1 && (
        <div role="tablist" aria-label="Obras" className="mt-8 flex flex-wrap gap-2">
          {OBRAS.map((o) => (
            <button key={o.id} role="tab" type="button" aria-selected={o.id === activa} onClick={() => setActiva(o.id)}
              className={`rounded-full border px-4 py-2 text-[14px] font-semibold transition ${o.id === activa ? 'border-tinta bg-tinta text-white' : 'border-linea text-tinta-2 hover:border-tinta-3'}`}>
              {o.nombre}
            </button>
          ))}
        </div>
      )}
      <div className="relative mt-6 aspect-[4/5] w-full overflow-hidden rounded-2xl border border-linea bg-[#cfdbe6] sm:aspect-[16/9]">
        {abierto ? <Visor key={obra.id} obra={obra} /> : (
          <button type="button" onClick={() => setAbierto(true)}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-tinta transition-colors hover:bg-white/20">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-md"><Rotate3d size={26} aria-hidden="true" /></span>
            <span className="text-[17px] font-semibold">Ver {obra.nombre} en 3D</span>
          </button>
        )}
        <p className="pointer-events-none absolute bottom-4 left-4 rounded-lg bg-white/85 px-3 py-1.5 text-[13px] font-medium text-tinta-2 backdrop-blur">
          {obra.nombre} · {obra.constructora}
        </p>
      </div>
      <p className="mt-3 text-sm text-tinta-3">Gire con el mouse o con el dedo; acerque con la rueda o con dos dedos.</p>
    </section>
  );
}
