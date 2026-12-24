import { useState } from 'react';
import { Clock, CheckCircle2, AlarmClock } from 'lucide-react';
import { postDosis, getProgreso } from '../api/client';
import confetti from 'canvas-confetti';

export default function PacienteRecordatorio({ session }) {
  const [status, setStatus] = useState('');
  const [done, setDone] = useState(false);

  async function handle(estado) {
    if (!session.pacienteId) {
      setStatus('Falta registrar el paciente');
      return;
    }
    await postDosis({
      pacienteId: session.pacienteId,
      tomado: estado === 'TOMADO',
      estado,
    });
    setDone(estado === 'TOMADO');
    setStatus(`Dosis ${estado.toLowerCase()}`);
    if (estado === 'TOMADO') {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
    }
  }

  return (
    <div className="p-5 space-y-4">
      <div className="bg-gradient-to-br from-pink-500 to-purple-500 text-white rounded-3xl p-6 text-center shadow-xl">
        <Clock size={36} className="mx-auto mb-2 opacity-90" />
        <p className="text-4xl font-extrabold tracking-tight">08:00</p>
        <p className="text-sm opacity-90 mt-1">Es hora de tu medicina</p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-5 shadow-[4px_4px_0_#1f2937]">
        <p className="text-xs font-bold text-pink-600 uppercase">Medicamento</p>
        <h2 className="text-lg font-extrabold text-gray-900">Sulfato Ferroso 300 mg</h2>
        <p className="text-xs text-gray-500 mt-1">1 tableta · según indicación médica</p>
      </div>

      <div className="space-y-2">
        <button
          onClick={() => handle('TOMADO')}
          className="w-full bg-emerald-500 text-white font-bold py-3 rounded-2xl border-2 border-gray-900 shadow-[3px_3px_0_#1f2937] flex items-center justify-center gap-2"
        >
          <CheckCircle2 size={18} /> Ya la tomé
        </button>
        <button
          onClick={() => handle('POSPUESTO')}
          className="w-full bg-amber-200 text-amber-900 font-bold py-3 rounded-2xl border-2 border-gray-900 shadow-[3px_3px_0_#1f2937] flex items-center justify-center gap-2"
        >
          <AlarmClock size={18} /> Posponer 10 min
        </button>
        <button
          onClick={() => handle('OMITIDO')}
          className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-2xl border-2 border-gray-900"
        >
          Omitir
        </button>
      </div>

      {status && (
        <p className="text-center text-sm font-bold text-emerald-600">{status}</p>
      )}
    </div>
  );
}