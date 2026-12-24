import { useEffect, useState } from 'react';
import { TrendingUp, FileText, HeartPulse, CalendarDays } from 'lucide-react';
import { getDashboardFamiliar } from '../api/client';

export default function FamiliarProgreso({ session }) {
  const [data, setData] = useState({
    registros: [],
    adherencia: 0,
    ultimaHb: null,
    pacienteUsuario: null,
  });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargar() {
      setCargando(true);
      try {
        const d = await getDashboardFamiliar();
        setData(d);
      } catch {}
      setCargando(false);
    }
    cargar();
  }, []);

  const registros = data.registros || [];
  const hbs = registros.filter((r) => r.hemoglobina).map((r) => r.hemoglobina);
  const nombrePaciente = data.pacienteUsuario?.nombre || 'Rosa Quispe';

  const formatearFecha = (f) => {
    if (!f) return '—';
    const d = new Date(f);
    return d.toLocaleDateString('es-ES', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const ultimo = registros[0];

  return (
    <div className="space-y-4 pb-4">
      <header>
        <p className="text-xs text-gray-500 font-medium">Seguimiento autorizado</p>
        <h2 className="text-xl font-extrabold text-gray-900">
          Progreso de {nombrePaciente}
        </h2>
      </header>

      <div className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <TrendingUp size={16} /> Adherencia semanal
        </div>
        <p className="text-3xl font-extrabold mt-1">
          {cargando ? '—' : `${data.adherencia ?? 0}%`}
        </p>
        <p className="text-xs opacity-90 mt-0.5">
          Registros totales: {registros.length} · Último: {ultimo ? formatearFecha(ultimo.fecha) : '—'}
        </p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase mb-2">
          <HeartPulse size={14} /> Hemoglobina
        </div>
        <p className="text-2xl font-extrabold text-emerald-600">
          {data.ultimaHb ? `${data.ultimaHb} g/dL` : '—'}
        </p>
        <div className="mt-3 flex items-end gap-1 h-20">
          {hbs.length === 0 && (
            <p className="text-xs text-gray-400">Sin datos de hemoglobina aún</p>
          )}
          {hbs.map((v, i) => (
            <div
              key={i}
              className="flex-1 bg-emerald-400 rounded-t-md"
              style={{ height: `${Math.min((v / 15) * 100, 100)}%` }}
            />
          ))}
        </div>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase mb-2">
          <CalendarDays size={14} /> Últimos registros
        </div>
        <div className="space-y-2">
          {registros.map((r) => (
            <div
              key={r.id}
              className="flex justify-between items-center border-b border-gray-100 py-2 text-xs"
            >
              <div>
                <p className="font-bold text-gray-800">{formatearFecha(r.fecha)}</p>
                <p className="text-gray-500">
                  {r.estado || 'PENDIENTE'} · Energía: {r.energia ?? '-'} · Hb: {r.hemoglobina ?? '-'} g/dL
                </p>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                  r.tomado
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {r.tomado ? 'TOMADO' : 'OMITIDO'}
              </span>
            </div>
          ))}
          {registros.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-4">
              Sin registros aún
            </p>
          )}
        </div>
      </div>
    </div>
  );
}