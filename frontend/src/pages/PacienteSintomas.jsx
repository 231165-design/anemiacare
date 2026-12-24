import { useState } from 'react';
import { Activity, Smile } from 'lucide-react';
import { postSintomas } from '../api/client';

export default function PacienteSintomas({ session, goTab }) {
  const [cansancio, setCansancio] = useState(false);
  const [mareos, setMareos] = useState(false);
  const [energia, setEnergia] = useState(3);
  const [hb, setHb] = useState(10.5);
  const [saved, setSaved] = useState(false);

  async function guardar() {
    if (!session.pacienteId) return;
    const sint = [];
    if (cansancio) sint.push('Cansancio');
    if (mareos) sint.push('Mareos');
    await postSintomas({
      pacienteId: session.pacienteId,
      sintomas: sint.join(','),
      energia,
      hemoglobina: hb,
    });
    setSaved(true);
    setTimeout(() => goTab('progreso'), 600);
  }

  return (
    <div className="p-5 space-y-4">
      <h2 className="text-xl font-extrabold text-gray-900">¿Cómo te sientes hoy?</h2>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <p className="text-xs font-bold text-pink-600 uppercase mb-2">Síntomas</p>
        <label className="flex items-center gap-3 py-1">
          <input type="checkbox" checked={cansancio} onChange={(e) => setCansancio(e.target.checked)} className="w-4 h-4 accent-pink-500" />
          <span className="text-sm font-medium">Cansancio</span>
        </label>
        <label className="flex items-center gap-3 py-1">
          <input type="checkbox" checked={mareos} onChange={(e) => setMareos(e.target.checked)} className="w-4 h-4 accent-pink-500" />
          <span className="text-sm font-medium">Mareos</span>
        </label>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase mb-2">
          <Activity size={14} /> Nivel de energía
        </div>
        <input type="range" min="1" max="5" value={energia} onChange={(e) => setEnergia(+e.target.value)} className="w-full accent-purple-500" />
        <div className="flex justify-between text-[11px] text-gray-500 mt-1">
          <span>Bajo</span><span>Medio</span><span>Alto</span>
        </div>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-rose-600 uppercase mb-2">
          <Smile size={14} /> Hemoglobina (opcional)
        </div>
        <input
          type="number" step="0.1" value={hb}
          onChange={(e) => setHb(parseFloat(e.target.value))}
          className="w-full border-2 border-gray-300 rounded-xl px-3 py-2 text-center text-lg font-bold"
        />
        <p className="text-center text-[11px] text-gray-500 mt-1">g/dL · Fecha: hoy</p>
      </div>

      <button
        onClick={guardar}
        className="w-full bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold py-3 rounded-2xl border-2 border-gray-900 shadow-[4px_4px_0_#1f2937]"
      >
        {saved ? '¡Guardado!' : 'Guardar registro'}
      </button>
    </div>
  );
}