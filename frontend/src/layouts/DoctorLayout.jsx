import { useEffect, useState } from 'react';
import {
  Stethoscope,
  TrendingUp,
  Calendar,
  MessageCircle,
  User,
  Bell,
} from 'lucide-react';
import DoctorDashboard from '../pages/DoctorDashboard';
import DoctorProgreso from '../pages/DoctorProgreso';
import DoctorAgenda from '../pages/DoctorAgenda';
import DoctorMensajes from '../pages/DoctorMensajes';
import PerfilConfig from '../pages/PerfilConfig';
import PhoneShell from '../components/PhoneShell';
import NotificacionesPanel from '../components/NotificacionesPanel';
import BotonVoz from '../components/BotonVoz';
import { useA11y } from '../context/A11yContext';
import { getNotificaciones } from '../api/client';

const TABS = [
  { id: 'dashboard', label: 'Pacientes', icon: Stethoscope, title: 'Panel · Doctor' },
  { id: 'progreso', label: 'Progreso', icon: TrendingUp, title: 'Progreso clínico' },
  { id: 'agenda', label: 'Agenda', icon: Calendar, title: 'Agenda clínica' },
  { id: 'mensajes', label: 'Mensajes', icon: MessageCircle, title: 'Mensajes clínicos' },
  { id: 'perfil', label: 'Perfil', icon: User, title: 'Mi perfil' },
];

export default function DoctorLayout({ session, onLogout }) {
  const [tab, setTab] = useState('dashboard');
  const [pacienteSeleccionado, setPacienteSeleccionado] = useState(null);
  const [notiAbierto, setNotiAbierto] = useState(false);
  const [noLeidas, setNoLeidas] = useState(0);
  const { detenerVoz } = useA11y();

  useEffect(() => {
    async function cargar() {
      try {
        const data = await getNotificaciones(session.usuario.id);
        setNoLeidas(data.noLeidas || 0);
      } catch {}
    }
    cargar();
    const t = setInterval(cargar, 15000);
    return () => clearInterval(t);
  }, [session.usuario.id]);

  function cambiarTab(id) {
    setTab(id);
    detenerVoz(); // al cambiar de pestaña la voz se calla
  }

  const current = TABS.find((t) => t.id === tab);
  const inicial = (session.usuario.nombre || 'D').trim()[0].toUpperCase();

  return (
    <PhoneShell>
      <header className="app-header">
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <span className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 text-white flex items-center justify-center text-sm font-extrabold border-2 border-gray-900 shadow-[2px_2px_0_#1f2937]">
              {inicial}
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider leading-none">
              AnemiaCare
            </p>
            <h1 className="text-[15px] font-extrabold text-gray-900 leading-tight mt-0.5">
              {current.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <BotonVoz />
          <button
            data-no-leer
            onClick={() => setNotiAbierto(true)}
            className="relative w-8 h-8 rounded-full bg-gray-50 border-2 border-gray-200 text-gray-600 flex items-center justify-center active:scale-95 transition"
            title="Notificaciones"
          >
            <Bell size={15} />
            {noLeidas > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center border border-white pulse-soft">
                {noLeidas}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="app-body screen-enter" key={tab}>
        {tab === 'dashboard' && (
          <DoctorDashboard
            session={session}
            onSelectPaciente={(p) => {
              setPacienteSeleccionado(p);
              cambiarTab('progreso');
            }}
          />
        )}
        {tab === 'progreso' && <DoctorProgreso usuarioId={pacienteSeleccionado?.id} />}
        {tab === 'agenda' && <DoctorAgenda pacienteSeleccionado={pacienteSeleccionado} />}
        {tab === 'mensajes' && <DoctorMensajes session={session} />}
        {tab === 'perfil' && <PerfilConfig session={session} onLogout={onLogout} />}
      </main>

      <nav data-no-leer className="app-tabbar grid-cols-5">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => cambiarTab(t.id)}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-2xl transition-all ${
                active
                  ? 'text-indigo-600 bg-indigo-50'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon size={19} strokeWidth={active ? 2.8 : 2} />
              <span className={`text-[9px] ${active ? 'font-extrabold' : 'font-semibold'}`}>
                {t.label}
              </span>
              {active && (
                <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-indigo-500" />
              )}
            </button>
          );
        })}
      </nav>

      <NotificacionesPanel
        usuarioId={session.usuario.id}
        abierto={notiAbierto}
        onClose={() => setNotiAbierto(false)}
      />
    </PhoneShell>
  );
}