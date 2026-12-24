import { useEffect, useState } from 'react';
import { Bell, Check, CheckCheck, X, Pill, Calendar, HeartPulse } from 'lucide-react';
import {
  getNotificaciones,
  marcarNotificacionLeida,
  leerTodasNotificaciones,
} from '../api/client';
import { useA11y } from '../context/A11yContext';

export default function NotificacionesPanel({ usuarioId, abierto, onClose }) {
  const { hablar } = useA11y();
  const [notis, setNotis] = useState([]);
  const [noLeidas, setNoLeidas] = useState(0);
  const [cargando, setCargando] = useState(false);

  async function cargar() {
    if (!usuarioId) return;
    setCargando(true);
    try {
      const data = await getNotificaciones(usuarioId);
      setNotis(data.notificaciones || []);
      setNoLeidas(data.noLeidas || 0);
    } catch {}
    setCargando(false);
  }

  useEffect(() => {
    if (abierto) cargar();
  }, [abierto, usuarioId]);

  async function marcarUna(id) {
    await marcarNotificacionLeida(id);
    await cargar();
    hablar('Notificación marcada como leída');
  }

  async function marcarTodas() {
    await leerTodasNotificaciones(usuarioId);
    await cargar();
    hablar('Todas las notificaciones marcadas como leídas');
  }

  function iconoTipo(tipo) {
    if (tipo === 'DOSIS') return <Pill size={16} className="text-pink-600" />;
    if (tipo === 'CITA') return <Calendar size={16} className="text-sky-600" />;
    if (tipo === 'SALUD') return <HeartPulse size={16} className="text-emerald-600" />;
    return <Bell size={16} className="text-amber-600" />;
  }

  if (!abierto) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col">
      {/* Fondo oscuro */}
      <div className="flex-1 bg-black/40" onClick={onClose} />

      {/* Panel deslizable */}
      <div className="bg-white rounded-t-3xl border-t-4 border-gray-900 shadow-2xl max-h-[70%] flex flex-col fade-up">
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b-2 border-gray-100">
          <div className="flex items-center gap-2">
            <Bell size={18} className="text-pink-600" />
            <h3 className="text-base font-extrabold text-gray-900">Notificaciones</h3>
            {noLeidas > 0 && (
              <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                {noLeidas} nuevas
              </span>
            )}
          </div>
          <div className="flex items-center gap-1">
            {noLeidas > 0 && (
              <button
                onClick={marcarTodas}
                className="text-[11px] font-bold text-pink-600 flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-pink-50"
              >
                <CheckCheck size={14} /> Leer todas
              </button>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {cargando && (
            <p className="text-xs text-gray-400 text-center py-4">Cargando...</p>
          )}
          {!cargando && notis.length === 0 && (
            <p className="text-xs text-gray-400 text-center py-6">
              No tienes notificaciones
            </p>
          )}
          {notis.map((n) => (
            <div
              key={n.id}
              className={`flex gap-3 p-3 rounded-2xl border-2 ${
                n.leida
                  ? 'bg-gray-50 border-gray-200'
                  : 'bg-pink-50 border-pink-300'
              }`}
            >
              <div className="w-9 h-9 rounded-full bg-white border-2 border-gray-900 flex items-center justify-center shrink-0">
                {iconoTipo(n.tipo)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900">{n.titulo}</p>
                <p className="text-xs text-gray-600 mt-0.5">{n.mensaje}</p>
                <p className="text-[10px] text-gray-400 mt-1">
                  {new Date(n.creadaEn).toLocaleString('es-ES')}
                </p>
              </div>
              {!n.leida && (
                <button
                  onClick={() => marcarUna(n.id)}
                  className="w-8 h-8 rounded-full bg-white border-2 border-gray-900 flex items-center justify-center self-start"
                  title="Marcar como leída"
                >
                  <Check size={14} className="text-emerald-600" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}