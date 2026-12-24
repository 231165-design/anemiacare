import { useEffect, useState } from 'react';
import { Calendar, Clock, HeartHandshake, Plus, Stethoscope } from 'lucide-react';
import { getDashboardFamiliar, getDashboardDoctor } from '../api/client';

export default function FamiliarAgenda() {
  const [paciente, setPaciente] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [registros, setRegistros] = useState([]);
  const [guardado, setGuardado] = useState(false);

  useEffect(() => {
    getDashboardFamiliar()
      .then((d) => {
        setPaciente(d.pacienteUsuario);
        setRegistros(d.registros || []);
      })
      .catch(() => {});
    getDashboardDoctor()
      .then((d) => {
        if (d.pacientes) {
          // Usuario doctor se obtiene de usuarios; aquí pedimos dashboard y sacamos un doctor
        }
      })
      .catch(() => {});
  }, []);

  function anadirAgenda() {
    setGuardado(true);
    setTimeout(() => setGuardado(false), 2500);
  }

  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-extrabold text-gray-900">Agenda familiar</h2>

      <div className="bg-gradient-to-br from-teal-500 to-cyan-500 text-white rounded-3xl p-5 shadow-lg">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase opacity-90">
          <Calendar size={16} /> Próximo control
        </div>
        <p className="text-2xl font-extrabold mt-1">12 de noviembre</p>
        <p className="text-xs opacity-90">Dr. Rivera · 09:30 a.m.</p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-teal-600 uppercase mb-2">
          <Clock size={14} /> Recordatorios
        </div>
        <p className="text-sm text-gray-700">💊 Medicamento · 08:00 a.m.</p>
        <p className="text-sm text-gray-700 mt-1">📅 Control médico · 12 nov</p>
        {paciente && (
          <p className="text-xs text-gray-500 mt-2">
            Paciente: <b>{paciente.nombre}</b>
          </p>
        )}
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase mb-2">
          <Stethoscope size={14} /> Doctor asignado
        </div>
        <p className="text-sm text-gray-700">
          Dr. Rivera · Medicina general
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Próximo control: 12 de noviembre, 09:30 a.m.
        </p>
      </div>

      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase mb-2">
          <HeartHandshake size={14} /> Apoyo
        </div>
        <p className="text-sm text-gray-700">
          Acompañar a la paciente a su próximo control.
        </p>
        <button
          onClick={anadirAgenda}
          className="mt-3 w-full bg-emerald-500 text-white font-bold py-2 rounded-xl border-2 border-gray-900 flex items-center justify-center gap-2"
        >
          <Plus size={16} /> {guardado ? 'Añadido ✓' : 'Añadir a mi agenda'}
        </button>
      </div>
    </div>
  );
}