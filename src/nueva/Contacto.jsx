import { useState } from 'react';
import { Check, Mail, Phone, Send } from 'lucide-react';
import { Aparecer } from './piezas.jsx';

// Contacto (16-dic-2026, Pedro: que el formulario funcione). La solicitud se
// manda al MVP (POST /api/publico/contacto): queda guardada y al equipo le llega
// un WhatsApp. Si el envío falla, se ofrece mandarla por WhatsApp como antes.
const API_CONTACTO = 'https://www.syncronizaco.cl/api/publico/contacto';
const WHATSAPP = '56975114550';
const CORREO = 'contacto@syncroniza.cl';

function Campo({ id, etiqueta, opcional, valor, alCambiar, error, autoComplete }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-tinta-2">
        {etiqueta} {opcional && <span className="font-normal text-tinta-4">(opcional)</span>}
      </label>
      <input
        id={id}
        value={valor}
        onChange={alCambiar}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-1.5 w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-tinta outline-none transition-colors placeholder:text-tinta-4 focus:border-marca focus:ring-2 focus:ring-marca/15 ${error ? 'border-[#D92D20]' : 'border-linea'}`}
      />
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-[#D92D20]">{error}</p>}
    </div>
  );
}

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', empresa: '', telefono: '', correo: '', obra: '', mensaje: '', sitio: '' });
  const [intentado, setIntentado] = useState(false);
  const [estado, setEstado] = useState('listo'); // listo · enviando · enviado · error
  const campo = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const errores = {
    nombre: form.nombre.trim() === '' ? 'Ingrese su nombre.' : null,
    empresa: form.empresa.trim() === '' ? 'Ingrese el nombre de su empresa.' : null,
    telefono: form.telefono.trim() === '' && form.correo.trim() === '' ? 'Deje un teléfono o un correo.' : null,
    correo: form.correo.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim()) ? 'Revise el correo.' : null,
  };
  const listo = !errores.nombre && !errores.empresa && !errores.telefono && !errores.correo;

  const cuerpo = () => [
    `Hola, soy ${form.nombre.trim()} de ${form.empresa.trim()}.`,
    form.telefono.trim() && `Teléfono: ${form.telefono.trim()}.`,
    form.obra.trim() && `Obra: ${form.obra.trim()}.`,
    'Solicito una demostración de Syncroniza.',
    form.mensaje.trim() && `\n${form.mensaje.trim()}`,
  ].filter(Boolean).join('\n');

  const porWhatsapp = () => {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(cuerpo())}`, '_blank', 'noopener,noreferrer');
  };
  const enviar = async (e) => {
    e.preventDefault();
    setIntentado(true);
    if (!listo || estado === 'enviando') return;
    setEstado('enviando');
    try {
      const r = await fetch(API_CONTACTO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, origen: window.location.href.slice(0, 200) }),
      });
      setEstado(r.ok ? 'enviado' : 'error');
    } catch {
      setEstado('error');
    }
  };
  const porCorreo = () => {
    setIntentado(true);
    if (!listo) return;
    const asunto = `Demo Syncroniza · ${form.empresa.trim()}`;
    window.location.href = `mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo())}`;
  };

  return (
    <section id="contacto" className="bg-tinta">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 sm:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Aparecer as="p" className="text-sm font-semibold uppercase tracking-[0.08em] text-[#8FB4F0]">Demostración</Aparecer>
          <Aparecer as="h2" retraso={60} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-[2.6rem] sm:leading-[1.15]">
            Digitalicemos su próxima obra.
          </Aparecer>
          <Aparecer as="p" retraso={120} className="mt-5 text-lg leading-relaxed text-[#B8C1D1]">
            Una sesión de 30 minutos con una obra real en pantalla: avance, costos, Last Planner y
            modelo 4D. Al cierre se define el alcance para su obra.
          </Aparecer>
          <Aparecer as="ul" retraso={180} className="mt-8 space-y-3">
            {['Se importa el programa vigente de MS Project.', 'Piloto acotado a una obra.', 'Sin instalación en terreno: opera sobre WhatsApp.'].map((t) => (
              <li key={t} className="flex gap-3 text-[15px] text-[#D5DBE5]">
                <Check size={18} className="mt-[2px] shrink-0 text-[#8FB4F0]" aria-hidden="true" />{t}
              </li>
            ))}
          </Aparecer>
          <Aparecer retraso={240} className="mt-10 border-t border-white/10 pt-8">
            <p className="text-sm font-medium text-[#8FB4F0]">O escríbanos directo</p>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-3 text-2xl font-semibold tracking-tight text-white hover:text-[#D5DBE5]">
              <Phone size={22} className="text-[#8FB4F0]" aria-hidden="true" />+56 9 7511 4550
            </a>
            <a href={`mailto:${CORREO}`} className="mt-2 flex items-center gap-3 text-[17px] text-[#D5DBE5] hover:text-white">
              <Mail size={18} className="text-[#8FB4F0]" aria-hidden="true" />{CORREO}
            </a>
          </Aparecer>
        </div>

        <Aparecer retraso={120} className="lg:col-span-7">
          <form onSubmit={enviar} noValidate className="relative rounded-2xl bg-white p-6 shadow-xl sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Campo id="nombre" etiqueta="Nombre" autoComplete="name" valor={form.nombre} alCambiar={campo('nombre')} error={intentado && errores.nombre} />
              <Campo id="empresa" etiqueta="Empresa" autoComplete="organization" valor={form.empresa} alCambiar={campo('empresa')} error={intentado && errores.empresa} />
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Campo id="telefono" etiqueta="Teléfono" autoComplete="tel" valor={form.telefono} alCambiar={campo('telefono')} error={intentado && errores.telefono} />
              <Campo id="correo" etiqueta="Correo" autoComplete="email" valor={form.correo} alCambiar={campo('correo')} error={intentado && errores.correo} />
            </div>
            {/* Trampa para robots: una persona no lo ve ni lo llena. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label htmlFor="sitio">Sitio web</label>
              <input id="sitio" tabIndex={-1} autoComplete="off" value={form.sitio} onChange={campo('sitio')} />
            </div>
            <div className="mt-5">
              <Campo id="obra" etiqueta="Obra" opcional valor={form.obra} alCambiar={campo('obra')} />
            </div>
            <div className="mt-5">
              <label htmlFor="mensaje" className="text-sm font-medium text-tinta-2">
                ¿Qué le interesa controlar? <span className="font-normal text-tinta-4">(opcional)</span>
              </label>
              <textarea
                id="mensaje"
                rows={3}
                value={form.mensaje}
                onChange={campo('mensaje')}
                placeholder="Ej.: el hormigón despachado versus colocado por semana."
                className="mt-1.5 w-full resize-none rounded-lg border border-linea bg-white px-3.5 py-2.5 text-[15px] text-tinta outline-none transition-colors placeholder:text-tinta-4 focus:border-marca focus:ring-2 focus:ring-marca/15"
              />
            </div>
            {estado === 'enviado' ? (
              <div role="status" className="mt-6 flex items-start gap-3 rounded-lg bg-[#ECFDF3] px-4 py-3.5 text-[15px] text-[#05603A]">
                <Check size={20} className="mt-[1px] shrink-0" aria-hidden="true" />
                <span>Recibimos su solicitud. Lo contactamos dentro del día hábil para coordinar la demostración.</span>
              </div>
            ) : (
              <button type="submit" disabled={estado === 'enviando'} className="btn-primario mt-6 w-full disabled:opacity-60">
                <Send size={18} aria-hidden="true" /> {estado === 'enviando' ? 'Enviando…' : 'Solicitar demostración'}
              </button>
            )}
            {estado === 'error' && (
              <p role="alert" className="mt-4 text-center text-sm text-[#D92D20]">
                No pudimos enviar la solicitud.{' '}
                <button type="button" onClick={porWhatsapp} className="font-semibold underline underline-offset-4">Envíela por WhatsApp</button>
              </p>
            )}
            <p className="mt-4 text-center text-sm text-tinta-3">
              ¿Prefiere escribirnos?{' '}
              <button type="button" onClick={porWhatsapp} className="font-semibold text-marca underline-offset-4 hover:underline">WhatsApp</button>
              {' · '}
              <button type="button" onClick={porCorreo} className="font-semibold text-marca underline-offset-4 hover:underline">{CORREO}</button>
            </p>
          </form>
        </Aparecer>
      </div>
    </section>
  );
}
