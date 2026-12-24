import { useState } from 'react';
import { A11yProvider } from './context/A11yContext';
import Login from './pages/Login';
import PacienteLayout from './layouts/PacienteLayout';
import FamiliarLayout from './layouts/FamiliarLayout';
import DoctorLayout from './layouts/DoctorLayout';
import { login, getPerfilPaciente } from './api/client';

export default function App() {
  const [session, setSession] = useState(null);

  async function handleLogin(identificador, password) {
    const usuario = await login(identificador, password);
    let pacienteId = null;
    if (usuario.rol === 'PACIENTE') {
      const perfil = await getPerfilPaciente(usuario.id);
      pacienteId = perfil.paciente?.id ?? null;
    }
    setSession({ usuario, pacienteId });
  }

  const onLogout = () => setSession(null);

  let pantalla = <Login onLogin={handleLogin} />;
  if (session?.usuario.rol === 'PACIENTE') {
    pantalla = <PacienteLayout session={session} onLogout={onLogout} />;
  } else if (session?.usuario.rol === 'FAMILIAR') {
    pantalla = <FamiliarLayout session={session} onLogout={onLogout} />;
  } else if (session?.usuario.rol === 'DOCTOR') {
    pantalla = <DoctorLayout session={session} onLogout={onLogout} />;
  }

  return <A11yProvider>{pantalla}</A11yProvider>;
}
