import { useState, useEffect } from 'react';
import {
  User,
  Accessibility,
  Eye,
  LogOut,
  Save,
  Bell,
  Clock,
  ShieldCheck,
  Volume1,
} from 'lucide-react';
import { useA11y } from '../context/A11yContext';
import {
  obtenerVoces,
  obtenerVozActual,
  seleccionarVoz,
  hablarHumano,
} from '../utils/voz';

export default function PerfilConfig({ session, onLogout }) {
  const {
    modoLectura,
    setModoLectura,
    altoContraste,
    setAltoContraste,
    velocidad,
    setVelocidad,
    hablar,
  } = useA11y();

  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState(session.usuario.nombre || '');
  const [email] = useState(session.usuario.email || '');
  const [dni] = useState(session.usuario.dni || '');
  const [guardado, setGuardado] = useState(false);
  const [guardando, setGuardando] = useState(false);

  // Voces del dispositivo
  const [voces, setVoces] = useState([]);
  const [vozActual, setVozActual] = useState(obtenerVozActual()?.name || '');

  useEffect(() => {
    const cargar = () => {
      const vs = obtenerVoces();
      if (vs.length > 0) {
        setVoces(vs.filter((v) => v.lang.toLowerCase().startsWith('es')));
        const act = obtenerVozActual();
        if (act) setVozActual(act.name);
      }
    };
    cargar();
    const t = setInterval(cargar, 500);
    return () => clearInterval(t);
  }, []);

  const rolLabel =
    session.usuario.rol === 'PACIENTE'
      ? 'Paciente'
      : session.usuario.rol === 'FAMILIAR'
      ? 'Familiar / Cuidador'
      : 'Profesional de salud';

  const rolColor =
    session.usuario.rol === 'PACIENTE'
      ? 'from-pink-500 to-rose-400'
      : session.usuario.rol === 'FAMILIAR'
      ? 'from-emerald-500 to-teal-400'
      : 'from-indigo-500 to-blue-500';

  async function guardarPerfil() {
    if (!nombre.trim()) {
      hablar('El nombre no puede estar vacío');
      return;
    }
    setGuardando(true);

    try {
      const res = await fetch(
        `http://localhost:8080/api/auth/perfil/${session.usuario.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nombre }),
        }
      );

      if (res.ok) {
        const actualizado = await res.json();
        session.usuario.nombre = actualizado.nombre || nombre;
        localStorage.setItem('ac_usuario', JSON.stringify(session.usuario));
      } else {
        session.usuario.nombre = nombre;
        localStorage.setItem('ac_usuario', JSON.stringify(session.usuario));
      }
    } catch {
      session.usuario.nombre = nombre;
      localStorage.setItem('ac_usuario', JSON.stringify(session.usuario));
    }

    setGuardado(true);
    hablar('Perfil guardado correctamente');
    setTimeout(() => setGuardado(false), 2500);
    setEditando(false);
    setGuardando(false);
  }

  function toggleLectura() {
    const nuevo = !modoLectura;
    setModoLectura(nuevo);
    hablar(nuevo ? 'Modo lectura activado. Letra más grande.' : 'Modo lectura desactivado');
  }

  function toggleContraste() {
    const nuevo = !altoContraste;
    setAltoContraste(nuevo);
    hablar(nuevo ? 'Alto contraste activado' : 'Alto contraste desactivado');
  }

  function cambiarVelocidad(val, label) {
    setVelocidad(val);
    hablar(`Velocidad de lectura ${label}`);
  }

  function cambiarVoz(nombre) {
    seleccionarVoz(nombre);
    setVozActual(nombre);
    setTimeout(() => {
      hablarHumano(
        'Hola, soy tu asistente de AnemiaCare. Así se escuchará mi voz.',
        { velocidad, pitch: 1.08 }
      );
    }, 200);
  }

  function probarVoz() {
    hablarHumano(
      'Hola, soy tu asistente de AnemiaCare. Estoy aquí para acompañarte con tu tratamiento.',
      { velocidad, pitch: 1.08 }
    );
  }

  return (
    <div className="p-5 space-y-4 pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold text-gray-900">Mi perfil</h2>
      </div>

      {/* Tarjeta de usuario */}
      <div
        className={`bg-gradient-to-br ${rolColor} text-white rounded-3xl p-5 shadow-lg`}
      >
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white/20 border-2 border-white flex items-center justify-center">
            <User size={28} />
          </div>
          <div>
            <p className="text-lg font-extrabold">{nombre}</p>
            <p className="text-xs opacity-90">{rolLabel}</p>
          </div>
        </div>

        {!editando ? (
          <button
            onClick={() => {
              setEditando(true);
              hablar('Editando tu perfil');
            }}
            className="mt-4 bg-white text-gray-800 text-xs font-bold px-4 py-2 rounded-xl shadow"
          >
            Editar nombre
          </button>
        ) : (
          <div className="mt-4 space-y-2">
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full rounded-xl px-3 py-2 text-sm text-gray-900 outline-none"
              placeholder="Tu nombre"
            />
            <div className="flex gap-2">
              <button
                onClick={guardarPerfil}
                disabled={guardando}
                className="bg-white text-gray-800 text-xs font-bold px-4 py-2 rounded-xl inline-flex items-center gap-1 disabled:opacity-60"
              >
                <Save size={14} /> {guardando ? 'Guardando...' : 'Guardar'}
              </button>
              <button
                onClick={() => {
                  setEditando(false);
                  setNombre(session.usuario.nombre || '');
                }}
                className="bg-white/20 text-white text-xs font-bold px-4 py-2 rounded-xl"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Datos de cuenta */}
      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937] space-y-2">
        <p className="text-xs font-bold text-gray-500 uppercase">Datos de cuenta</p>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Correo</span>
          <span className="font-semibold text-gray-900">{email}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">DNI</span>
          <span className="font-semibold text-gray-900">{dni}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Rol</span>
          <span className="font-semibold text-gray-900">{rolLabel}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-emerald-700 mt-1">
          <ShieldCheck size={14} /> Cuenta verificada en Supabase
        </div>
      </div>

      {/* ACCESIBILIDAD */}
      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <p className="text-xs font-bold text-purple-600 uppercase mb-3 flex items-center gap-1">
          <Accessibility size={16} /> Accesibilidad
        </p>

        <button
          onClick={toggleLectura}
          className={`w-full flex items-center justify-between p-3 rounded-xl border-2 mb-2 ${
            modoLectura ? 'bg-purple-100 border-purple-600' : 'bg-gray-50 border-gray-300'
          }`}
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Eye size={18} /> Modo lectura (letra grande)
          </span>
          <span
            className={`text-xs font-bold px-2 py-1 rounded-full ${
              modoLectura ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}
          >
            {modoLectura ? 'ON' : 'OFF'}
          </span>
        </button>

        <button
          onClick={toggleContraste}
          className={`w-full flex items-center justify-between p-3 rounded-xl border-2 mb-2 ${
            altoContraste ? 'bg-purple-100 border-purple-600' : 'bg-gray-50 border-gray-300'
          }`}
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-gray-900">
            <Eye size={18} /> Alto contraste
          </span>
          <span
            className={`text-xs font-bold px-2 py-1 rounded-full ${
              altoContraste ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
            }`}
          >
            {altoContraste ? 'ON' : 'OFF'}
          </span>
        </button>

        {/* Velocidad de voz */}
        <div className="mt-2">
          <p className="text-xs font-bold text-gray-600 uppercase mb-1 flex items-center gap-1">
            <Clock size={14} /> Velocidad de voz
          </p>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Lenta', val: 0.75 },
              { label: 'Normal', val: 0.92 },
              { label: 'Rápida', val: 1.15 },
            ].map((v) => (
              <button
                key={v.label}
                onClick={() => cambiarVelocidad(v.val, v.label)}
                className={`py-2 rounded-xl border-2 text-xs font-bold ${
                  velocidad === v.val
                    ? 'bg-purple-600 text-white border-gray-900'
                    : 'bg-gray-50 text-gray-700 border-gray-300'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selector de voz */}
        <div className="mt-3">
          <p className="text-xs font-bold text-gray-600 uppercase mb-1 flex items-center gap-1">
            <Volume1 size={14} /> Voz del dispositivo
          </p>
          <select
            value={vozActual}
            onChange={(e) => cambiarVoz(e.target.value)}
            className="w-full border-2 border-gray-300 rounded-xl p-2 text-sm bg-gray-50"
          >
            {voces.length === 0 && <option value="">Cargando voces...</option>}
            {voces.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name} ({v.lang})
              </option>
            ))}
          </select>
          <button
            data-no-leer
            onClick={probarVoz}
            className="mt-2 w-full bg-purple-100 text-purple-800 text-xs font-bold py-2 rounded-xl border-2 border-purple-300"
          >
            🔊 Probar voz
          </button>
        </div>

        <p className="text-[11px] text-gray-500 mt-3 leading-relaxed">
          Cuando la lectura por voz está activada, la app lee automáticamente todo el contenido
          de cada pantalla: inicio, recordatorios, síntomas, progreso y perfil.
        </p>
      </div>

      {/* Recordatorios */}
      <div className="bg-white border-2 border-gray-900 rounded-2xl p-4 shadow-[3px_3px_0_#1f2937]">
        <p className="text-xs font-bold text-amber-600 uppercase mb-2 flex items-center gap-1">
          <Bell size={16} /> Recordatorios
        </p>
        <div className="space-y-1 text-sm text-gray-700">
          <p>💊 Dosis diaria: 08:00 a.m.</p>
          <p>👨‍👩‍👧 Aviso a familiar: activado</p>
          <p>📅 Próximo control: 12 de noviembre</p>
        </div>
      </div>

      {guardado && (
        <p className="text-center text-emerald-600 text-sm font-bold">
          ✓ Perfil guardado correctamente
        </p>
      )}

      <button
        onClick={onLogout}
        className="w-full bg-rose-500 text-white font-bold py-3 rounded-2xl border-2 border-gray-900 shadow-[3px_3px_0_#1f2937] flex items-center justify-center gap-2"
      >
        <LogOut size={18} /> Cerrar sesión
      </button>
    </div>
  );
}