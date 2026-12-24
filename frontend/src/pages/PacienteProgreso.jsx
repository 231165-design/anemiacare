import { useEffect, useState } from 'react';
import {
  Pill,
  Lightbulb,
  ChevronRight,
  CalendarDays,
  Activity,
  Utensils,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { getProgreso } from '../api/client';

export default function PacienteInicio({ session, goTab }) {
  const [prog, setProg] = useState({
    adherenciaPorcentaje: 0,
    rachaDias: 0,
    registros: [],
  });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    let activo = true;
    async function cargar() {
      if (!session.pacienteId) {
        setCargando(false);
        return;
      }
      try {
        const data = await getProgreso(session.pacienteId);
        if (activo) setProg(data);
      } catch {
        // silencioso: se mantienen valores por defecto
      } finally {
        if (activo) setCargando(false);
      }
    }
    cargar();
    return () => {
      activo = false;
    };
  }, [session.pacienteId]);

  const hoy = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  const primerNombre = (session.usuario.nombre || 'Paciente').split(' ')[0];
  const ultimaHb = (prog.registros || []).find((r) => r.hemoglobina)?.hemoglobina;

  return (
    <div className="space-y-4 pb-4">
      {/* Cabecera de saludo */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-gray-500 font-medium capitalize">{hoy}</p>
          <h1 className="text-2xl font-extrabold text-gray-900 leading-tight">
            Hola, {primerNombre} 👋
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Tu tratamiento de hoy está listo
          </p>
        </div>
      </div>

      {/* Tarjeta principal: próxima dosis */}
      <div className="relative overflow-hidden bg-gradient-to-br from-pink-500 via-rose-500 to-orange-400 text-white rounded-3xl p-5 shadow-xl">
        <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full bg-white/10" />
        <div className="absolute -right-2 top-10 w-14 h-14 rounded-full bg-white/10" />

        <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide opacity-90">
          <Pill size={15} /> Próxima dosis
        </div>
        <p className="text-4xl font-extrabold mt-2 tracking-tight">08:00</p>
        <p className="text-sm opacity-95 mt-0.5">
          Sulfato ferroso 300 mg · 1 tableta
        </p>

        <button
          onClick={() => goTab('agenda')}
          className="mt-4 bg-white text-pink-600 font-bold text-xs px-4 py-2.5 rounded-xl inline-flex items-center gap-1 shadow-md active:scale-95 transition"
        >
          Ir al recordatorio <ChevronRight size={15} />
        </button>
      </div>

      {/* Estadísticas: adherencia y racha */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
          <div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase">
            <TrendingUp size={13} className="text-pink-500" /> Adherencia
          </div>
          <p className="text-3xl font-extrabold text-pink-600 mt-1">
            {cargando ? '—' : `${prog.adherenciaPorcentaje}%`}
          </p>
          <div className="w-full h-1.5 bg-pink-100 rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-pink-500 rounded-full transition-all duration-700"
              style={{ width: `${Math.min(prog.adherenciaPorcentaje || 0, 100)}%` }}
            />
          </div>
          <p className="text-[11px] text-gray-500 mt-1">Últimos 7 días</p>
        </div>

        <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
          <div className="flex items-center gap-1 text-[10px] font-bold text-gray-500 uppercase">
            <Sparkles size={13} className="text-emerald-500" /> Racha
          </div>
          <p className="text-3xl font-extrabold text-emerald-600 mt-1">
            {cargando ? '—' : prog.rachaDias}
            <span className="text-sm font-bold text-emerald-500 ml-1">días</span>
          </p>
          <p className="text-[11px] text-gray-500 mt-2">Sin fallar tu tratamiento</p>
        </div>
      </div>

      {/* Última hemoglobina */}
      {ultimaHb && (
        <div className="bg-sky-50 border-2 border-sky-300 rounded-2xl p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity size={18} className="text-sky-600" />
            <div>
              <p className="text-[10px] font-bold text-sky-700 uppercase">
                Última hemoglobina
              </p>
              <p className="text-sm font-extrabold text-sky-900">{ultimaHb} g/dL</p>
            </div>
          </div>
          <button
            onClick={() => goTab('progreso')}
            className="text-[11px] font-bold text-sky-700 underline"
          >
            Ver evolución
          </button>
        </div>
      )}

      {/* Accesos rápidos */}
      <div className="grid grid-cols-3 gap-2">
        <button
          onClick={() => goTab('registro')}
          className="bg-purple-100 border-2 border-gray-900 rounded-2xl py-3 flex flex-col items-center gap-1 text-[11px] font-bold text-purple-900 shadow-[2px_2px_0_#1f2937] active:translate-y-0.5 transition"
        >
          <Activity size={18} />
          Síntomas
        </button>
        <button
          onClick={() => goTab('registro')}
          className="bg-amber-100 border-2 border-gray-900 rounded-2xl py-3 flex flex-col items-center gap-1 text-[11px] font-bold text-amber-900 shadow-[2px_2px_0_#1f2937] active:translate-y-0.5 transition"
        >
          <Utensils size={18} />
          Aliment.
        </button>
        <button
          onClick={() => goTab('progreso')}
          className="bg-sky-100 border-2 border-gray-900 rounded-2xl py-3 flex flex-col items-center gap-1 text-[11px] font-bold text-sky-900 shadow-[2px_2px_0_#1f2937] active:translate-y-0.5 transition"
        >
          <CalendarDays size={18} />
          Progreso
        </button>
      </div>

      {/* Consejo del día */}
      <div className="bg-yellow-50 border-2 border-yellow-400 rounded-2xl p-4 flex gap-3">
        <div className="w-9 h-9 rounded-full bg-yellow-200 flex items-center justify-center shrink-0">
          <Lightbulb className="text-yellow-700" size={18} />
        </div>
        <div>
          <p className="text-xs font-bold text-yellow-800">CONSEJO DEL DÍA</p>
          <p className="text-xs text-yellow-900 mt-0.5 leading-relaxed">
            Combina el hierro con vitamina C (naranja o limón) para mejorar la
            absorción. Evita el té o café cerca de la dosis.
          </p>
        </div>
      </div>
    </div>
  );
}