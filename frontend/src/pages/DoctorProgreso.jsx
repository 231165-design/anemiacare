import { useEffect, useState } from 'react';
import { TrendingUp, HeartPulse, CalendarDays } from 'lucide-react';
import { getFichaDoctor } from '../api/client';

export default function DoctorProgreso({ usuarioId }) {
  const [ficha, setFicha] = useState(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!usuarioId) {
      setCargando(false);
      return;
    }
    getFichaDoctor(usuarioId)
      .then((d) => setFicha(d))
      .catch(() => {})
      .finally(() => setCargando(false));
  }, [usuarioId]);

  if (!usuarioId) {
    return (
      <div className="p-4 text-center text-sm text-gray-500">
        Selecciona un paciente en la pestaña <b>Pacientes</b>.
      </div>
    );
  }

  const registros = ficha?.registros || [];
  const hbs = registros.filter((r) => r.hemoglobina).map((r) => r.hemoglobina);

  const formatearFecha = (f) => {
    if (!f) return '—';
    const d = new Date(f);
    return d.toLocaleDateString('es-ES', {
      weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
    });
  };

  return (
    <div className="space-y-4 pb-4">
      <header>
        <p className="text-xs text-gray-500 font-medium">Seguimiento clínico</p>
        <h2 className="text-xl font-extrabold text-gray-900">
          {ficha?.usuario?.nombre || 'Paciente'}
        </h2>
      </header>

      <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <TrendingUp size={16} /> Adherencia
        </div>
        <p className="text-3xl font-extrabold mt-1">
          {cargando ? '—' : `${ficha?.adherencia ?? 0}%`}
        </p>
        <p className="text-xs opacity-90">
          Registros: {registros.length}
        </p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase mb-2">
          <HeartPulse size={14} /> Hemoglobina
        </div>
        <p className="text-2xl font-extrabold text-indigo-600">
          {ficha?.ultimaHb ? `${ficha.ultimaHb} g/dL` : '—'}
        </p>
        <div className="mt-3 flex items-end gap-1 h-20">
          {hbs.map((v, i) => (
            <div
              key={i}
              className="flex-1 bg-indigo-400 rounded-t-md"
              style={{ height: `${Math.min((v / 15) * 100, 100)}%` }}
            />
          ))}
          {hbs.length === 0 && (
            <p className="text-xs text-gray-400">Sin datos aún</p>
          )}
        </div>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-indigo-700 uppercase mb-2">
          <CalendarDays size={14} /> Últimos registros
        </div>
        <div className="space-y-2">
          {registros.map((r) => (
            <div key={r.id} className="border-b border-gray-100 py-2 text-xs flex justify-between">
              <div>
                <p className="font-bold text-gray-800">{formatearFecha(r.fecha)}</p>
                <p className="text-gray-500">
                  {r.estado || 'PENDIENTE'} · Hb: {r.hemoglobina ?? '-'} · Energía: {r.energia ?? '-'}
                </p>
              </div>
              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${r.tomado ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                {r.tomado ? 'TOMADO' : 'OMITIDO'}
              </span>
            </div>
          ))}
          {registros.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-4">Sin registros aún</p>
          )}
        </div>
      </div>
    </div>
  );
}