import { useEffect, useState } from 'react';
import { Stethoscope, User, ChevronRight } from 'lucide-react';
import { getDashboardDoctor } from '../api/client';

export default function DoctorDashboard({ session, onSelectPaciente }) {
  const [data, setData] = useState({ pacientes: [] });

  useEffect(() => {
    getDashboardDoctor().then(setData).catch(() => {});
  }, []);

  return (
    <div className="p-5 space-y-4">
      <header>
        <p className="text-xs text-gray-500 font-medium">Panel clínico</p>
        <h1 className="text-2xl font-extrabold text-gray-900">{session.usuario.nombre}</h1>
      </header>

      <div className="bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <Stethoscope size={16} /> Resumen
        </div>
        <p className="text-3xl font-extrabold mt-1">{data.pacientes?.length ?? 0}</p>
        <p className="text-xs opacity-90">pacientes en seguimiento</p>
      </div>

      <div>
        <p className="text-xs font-bold text-gray-500 uppercase mb-2">Pacientes recientes</p>
        <div className="space-y-2">
          {(data.pacientes || []).map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectPaciente(p)}
              className="w-full bg-white border-2 border-gray-900 rounded-2xl p-4 flex items-center justify-between shadow-[3px_3px_0_#1f2937] hover:bg-indigo-50 transition"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center">
                  <User size={18} className="text-indigo-700" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-gray-900">{p.nombre}</p>
                  <p className="text-[11px] text-gray-500">{p.email}</p>
                </div>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}