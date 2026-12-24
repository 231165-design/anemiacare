import { useEffect, useState } from 'react';
import { Pill, TrendingUp, Lightbulb, ChevronRight } from 'lucide-react';
import { getProgreso } from '../api/client';

export default function PacienteInicio({ session, goTab }) {
  const [prog, setProg] = useState({ adherenciaPorcentaje: 0, rachaDias: 0 });

  useEffect(() => {
    if (session.pacienteId) {
      getProgreso(session.pacienteId).then(setProg).catch(() => {});
    }
  }, [session.pacienteId]);

  return (
    <div className="p-5 space-y-4">
      <header>
        <p className="text-xs text-gray-500 font-medium">Hola de nuevo 👋</p>
        <h1 className="text-2xl font-extrabold text-gray-900">{session.usuario.nombre}</h1>
      </header>

      <div className="bg-gradient-to-r from-pink-500 to-rose-400 text-white rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <Pill size={16} /> Próxima dosis
        </div>
        <p className="text-2xl font-extrabold mt-2">08:00 a.m.</p>
        <p className="text-sm opacity-90">Sulfato ferroso 300 mg · 1 tableta</p>
        <button
          onClick={() => goTab('agenda')}
          className="mt-3 bg-white text-pink-600 font-bold text-xs px-4 py-2 rounded-xl inline-flex items-center gap-1 shadow"
        >
          Ir al recordatorio <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
          <p className="text-[10px] font-bold text-gray-500 uppercase">Adherencia</p>
          <p className="text-2xl font-extrabold text-pink-600">{prog.adherenciaPorcentaje}%</p>
          <p className="text-[11px] text-gray-500">Semanal</p>
        </div>
        <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
          <p className="text-[10px] font-bold text-gray-500 uppercase">Racha</p>
          <p className="text-2xl font-extrabold text-emerald-600">{prog.rachaDias} días</p>
          <p className="text-[11px] text-gray-500">Sin fallar</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button onClick={() => goTab('registro')} className="bg-purple-100 border-2 border-gray-900 rounded-2xl py-3 text-xs font-bold text-purple-900 shadow-[2px_2px_0_#1f2937]">Síntomas</button>
        <button className="bg-amber-100 border-2 border-gray-900 rounded-2xl py-3 text-xs font-bold text-amber-900 shadow-[2px_2px_0_#1f2937]">Aliment.</button>
        <button onClick={() => goTab('progreso')} className="bg-sky-100 border-2 border-gray-900 rounded-2xl py-3 text-xs font-bold text-sky-900 shadow-[2px_2px_0_#1f2937]">Progreso</button>
      </div>

      <div className="bg-yellow-50 border-2 border-yellow-400 rounded-2xl p-4 flex gap-3">
        <Lightbulb className="text-yellow-600 shrink-0" size={20} />
        <div>
          <p className="text-xs font-bold text-yellow-800">CONSEJO DEL DÍA</p>
          <p className="text-xs text-yellow-900 mt-0.5">Combina el hierro con vitamina C (naranja o limón) para mejorar la absorción.</p>
        </div>
      </div>
    </div>
  );
}