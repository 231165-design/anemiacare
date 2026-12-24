import { useEffect, useState } from 'react';
import { ArrowLeft, ClipboardPlus, HeartPulse } from 'lucide-react';
import { getFichaDoctor, postObservacion } from '../api/client';

export default function DoctorFicha({ session, usuarioId, onBack }) {
  const [ficha, setFicha] = useState(null);
  const [nota, setNota] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (usuarioId) getFichaDoctor(usuarioId).then(setFicha).catch(() => {});
  }, [usuarioId]);

  async function guardar() {
    if (!nota || !ficha?.paciente?.id) return;
    await postObservacion({
      doctorId: session.usuario.id,
      pacienteId: ficha.paciente.id,
      nota,
    });
    setNota('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (!usuarioId) {
    return (
      <div className="p-5 text-center text-sm text-gray-500">
        Selecciona un paciente en la pestaña "Pacientes".
      </div>
    );
  }

  return (
    <div className="p-5 space-y-4">
      <button onClick={onBack} className="flex items-center gap-1 text-xs font-bold text-indigo-600">
        <ArrowLeft size={16} /> Volver
      </button>

      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-3xl p-5 shadow-lg">
        <p className="text-xs uppercase opacity-90 font-semibold">Ficha del paciente</p>
        <p className="text-xl font-extrabold mt-1">{ficha?.usuario?.nombre || '—'}</p>
        <p className="text-xs opacity-90">Edad: {ficha?.paciente?.edad ?? '—'} años · {ficha?.paciente?.diagnostico || ''}</p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase mb-2">
          <HeartPulse size={14} /> Registros recientes
        </div>
        <div className="space-y-1 max-h-40 overflow-y-auto">
          {(ficha?.registros || []).map((r) => (
            <div key={r.id} className="text-xs flex justify-between border-b border-gray-100 py-1">
              <span>{r.fecha}</span>
              <span className="font-semibold">Hb: {r.hemoglobina ?? '-'}</span>
            </div>
          ))}
          {(ficha?.registros || []).length === 0 && <p className="text-xs text-gray-400">Sin registros</p>}
        </div>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase mb-2">
          <ClipboardPlus size={14} /> Nueva observación
        </div>
        <textarea
          value={nota}
          onChange={(e) => setNota(e.target.value)}
          rows={3}
          placeholder="Escribe una nota clínica..."
          className="w-full border-2 border-gray-300 rounded-xl p-2 text-sm focus:outline-none focus:border-indigo-500"
        />
        <button
          onClick={guardar}
          className="mt-2 w-full bg-indigo-500 text-white font-bold py-2 rounded-xl border-2 border-gray-900"
        >
          {saved ? '¡Guardado!' : 'Guardar observación'}
        </button>
      </div>

      {(ficha?.observaciones || []).length > 0 && (
        <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-3">
          <p className="text-xs font-bold text-indigo-800 mb-1">OBSERVACIONES PREVIAS</p>
          {ficha.observaciones.map((o) => (
            <p key={o.id} className="text-xs text-indigo-900 border-b border-indigo-100 py-1">{o.nota}</p>
          ))}
        </div>
      )}
    </div>
  );
}