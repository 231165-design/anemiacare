import { useEffect, useState } from 'react';
import { Send, Heart, Stethoscope, User } from 'lucide-react';
import {
  getConversacion,
  enviarMensajeUnificado,
  getUsuarios,
} from '../api/client';

export default function FamiliarMensajes({ session }) {
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState('');
  const [destino, setDestino] = useState('paciente');
  const [paciente, setPaciente] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [enviando, setEnviando] = useState(false);

  async function cargarConversacion() {
    const otro = destino === 'paciente' ? paciente : doctor;
    if (!otro) return;
    try {
      const m = await getConversacion(session.usuario.id, otro.id);
      setMensajes(Array.isArray(m) ? m : []);
    } catch {
      setMensajes([]);
    }
  }

  useEffect(() => {
    getUsuarios()
      .then((us) => {
        const pac = us.find((u) => u.rol === 'PACIENTE');
        const doc = us.find((u) => u.rol === 'DOCTOR');
        if (pac) setPaciente(pac);
        if (doc) setDoctor(doc);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    cargarConversacion();
    const t = setInterval(cargarConversacion, 6000);
    return () => clearInterval(t);
  }, [destino, paciente, doctor]);

  async function enviar() {
    if (!texto.trim()) return;
    const otro = destino === 'paciente' ? paciente : doctor;
    if (!otro) return;
    setEnviando(true);
    await enviarMensajeUnificado({
      deUsuarioId: session.usuario.id,
      paraUsuarioId: otro.id,
      mensaje: texto.trim(),
    });
    setTexto('');
    await cargarConversacion();
    setEnviando(false);
  }

  return (
    <div className="space-y-4 pb-4 flex flex-col h-full">
      <h2 className="text-xl font-extrabold text-gray-900">Mensajes de apoyo</h2>

      <div className="bg-gradient-to-br from-pink-500 to-rose-400 text-white rounded-3xl p-4 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <Heart size={16} /> Conversación
        </div>
        <p className="text-xs opacity-90 mt-1">
          Puedes enviar un mensaje a tu familiar o al doctor.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => setDestino('paciente')}
          className={`flex items-center justify-center gap-1 py-2 rounded-xl border-2 text-xs font-bold ${
            destino === 'paciente'
              ? 'bg-emerald-500 text-white border-gray-900'
              : 'bg-white text-gray-600 border-gray-300'
          }`}
        >
          <User size={14} /> {paciente?.nombre || 'Rosa'}
        </button>
        <button
          onClick={() => setDestino('doctor')}
          className={`flex items-center justify-center gap-1 py-2 rounded-xl border-2 text-xs font-bold ${
            destino === 'doctor'
              ? 'bg-indigo-500 text-white border-gray-900'
              : 'bg-white text-gray-600 border-gray-300'
          }`}
        >
          <Stethoscope size={14} /> {doctor?.nombre || 'Dr. Rivera'}
        </button>
      </div>

      <div className="flex-1 space-y-2 min-h-[180px] max-h-[300px] overflow-y-auto">
        {mensajes.length === 0 && (
          <p className="text-xs text-gray-400 text-center py-4">
            Aún no hay mensajes
          </p>
        )}
        {mensajes.map((m) => {
          const mio = m.deUsuarioId === session.usuario.id;
          return (
            <div
              key={m.id}
              className={`max-w-[85%] p-3 rounded-2xl text-sm border-2 border-gray-900 shadow-[2px_2px_0_#1f2937] ${
                mio
                  ? 'ml-auto bg-emerald-100 text-emerald-900'
                  : 'bg-white text-gray-800'
              }`}
            >
              <p className="text-[10px] font-bold text-gray-500 mb-1">
                {m.deNombre} → {m.paraNombre}
              </p>
              {m.mensaje}
            </div>
          );
        })}
      </div>

      <div className="flex gap-2">
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="flex-1 border-2 border-gray-900 rounded-xl px-3 py-2 text-sm"
        />
        <button
          onClick={enviar}
          disabled={enviando}
          className="bg-emerald-500 text-white font-bold px-4 rounded-xl border-2 border-gray-900 flex items-center gap-1 disabled:opacity-60"
        >
          <Send size={16} /> {enviando ? '...' : 'Enviar'}
        </button>
      </div>
    </div>
  );
}