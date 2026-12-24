import { Calendar, Clock, ClipboardPlus, User } from 'lucide-react';

export default function DoctorAgenda({ pacienteSeleccionado }) {
  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-extrabold text-gray-900">Agenda clínica</h2>

      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <Calendar size={16} /> Próximo control
        </div>
        <p className="text-2xl font-extrabold mt-1">12 de noviembre</p>
        <p className="text-xs opacity-90">
          {pacienteSeleccionado?.nombre || 'Rosa Quispe'} · 09:30 a.m.
        </p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase mb-2">
          <Clock size={14} /> Horarios de hoy
        </div>
        <p className="text-sm text-gray-700">09:30 · Control de Rosa Quispe</p>
        <p className="text-sm text-gray-700 mt-1">11:00 · Revisión de exámenes</p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase mb-2">
          <ClipboardPlus size={14} /> Tareas pendientes
        </div>
        <p className="text-sm text-gray-700">Revisar registros de adherencia</p>
        <p className="text-sm text-gray-700 mt-1">Confirmar próxima cita</p>
      </div>

      <div className="bg-indigo-50 border-2 border-indigo-200 rounded-2xl p-4">
        <p className="text-xs font-bold text-indigo-800">SEGURIDAD</p>
        <p className="text-xs text-indigo-900 mt-1">
          El acceso requiere cuenta profesional autorizada. Las decisiones clínicas
          corresponden al profesional en la atención.
        </p>
      </div>
    </div>
  );
}