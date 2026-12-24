import { useEffect, useState } from 'react';
import {
  Heart,
  Calendar,
  Clock,
  Eye,
  ShieldCheck,
  BellRing,
  ChevronRight,
  Users,
} from 'lucide-react';
import {
  getDashboardFamiliar,
  enviarRecordatorioFamiliar,
} from '../api/client';

export default function FamiliarDashboard({ session, goTab }) {
  const [data, setData] = useState({
    pacientes: [],
    paciente: null,
    registros: [],
    adherencia: 0,
    ultimoRegistro: null,
    ultimaHb: null,
  });
  const [enviado, setEnviado] = useState(false);
  const [cargando, setCargando] = useState(true);

  async function cargar() {
    setCargando(true);
    try {
      const d = await getDashboardFamiliar();
      setData(d);
    } catch {}
    setCargando(false);
  }

  useEffect(() => {
    cargar();
  }, []);

  async function enviarRecordatorio() {
    if (!data.paciente) return;
    await enviarRecordatorioFamiliar(data.paciente.id);
    setEnviado(true);
    setTimeout(() => setEnviado(false), 2500);
  }

  const paciente = data.paciente;
  const registros = data.registros || [];
  const ultimo = registros[0];
  const racha = registros.filter((r) => r.tomado).length;

  return (
    <div className="space-y-4 pb-4">
      <header>
        <p className="text-xs text-gray-500 font-medium">Acompañamiento</p>
        <h1 className="text-2xl font-extrabold text-gray-900">
          {session.usuario.nombre}
        </h1>
      </header>

      {/* Paciente vinculado */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <Heart size={16} /> Paciente vinculado
        </div>
        <p className="text-xl font-extrabold mt-1">
          {paciente?.nombre || 'Sin paciente'}
        </p>
        <p className="text-xs opacity-90">
          Hija · permisos de adherencia y Hb
        </p>
        <button
          onClick={() => goTab && goTab('progreso')}
          className="mt-3 bg-white text-emerald-700 font-bold text-xs px-4 py-2 rounded-xl inline-flex items-center gap-1 shadow"
        >
          Ver seguimiento autorizado <ChevronRight size={14} />
        </button>
      </div>

      {/* Resumen de hoy */}
      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase mb-2">
          <Clock size={14} /> Resumen de hoy
        </div>
        <div className="space-y-1 text-sm text-gray-700">
          <p>
            💊 Próxima dosis: <b>08:00 a.m.</b> · Sulfato ferroso
          </p>
          <p>
            📝 Último registro:{' '}
            <b>{ultimo?.fecha || 'Sin registros aún'}</b>
          </p>
          <p>
            📊 Adherencia semanal: <b>{data.adherencia}%</b>
          </p>
          {data.ultimaHb && (
            <p>
              🩸 Última hemoglobina: <b>{data.ultimaHb} g/dL</b>
            </p>
          )}
        </div>
      </div>

      {/* Estado compartido */}
      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase mb-2">
          <Eye size={14} /> Estado compartido
        </div>
        <p className="text-sm text-gray-700">
          {ultimo
            ? `Último registro: ${ultimo.fecha}`
            : 'El paciente aún no ha registrado su dosis.'}
        </p>
        <div className="flex items-center gap-1 text-[11px] text-emerald-700 mt-2">
          <ShieldCheck size={14} /> Datos autorizados por la paciente
        </div>
      </div>

      {/* Enviar recordatorio amable */}
      <button
        onClick={enviarRecordatorio}
        className="w-full bg-emerald-500 text-white font-bold py-3 rounded-2xl border-2 border-gray-900 shadow-[3px_3px_0_#1f2937] flex items-center justify-center gap-2"
      >
        <BellRing size={18} /> Enviar recordatorio amable
      </button>
      {enviado && (
        <p className="text-center text-emerald-600 text-sm font-bold">
          ✓ Recordatorio enviado
        </p>
      )}

      {/* Privacidad */}
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4">
        <p className="text-xs font-bold text-emerald-800">PRIVACIDAD</p>
        <p className="text-xs text-emerald-900 mt-1">
          La paciente autoriza qué datos comparte. El familiar no cambia dosis,
          diagnósticos ni indicaciones médicas.
        </p>
      </div>
    </div>
  );
}