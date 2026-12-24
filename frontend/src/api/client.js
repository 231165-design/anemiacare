const API = "http://localhost:8080";

/* ===================== AUTH ===================== */

export async function login(identificador, password) {
  const res = await fetch(`${API}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identificador, password }),
  });
  if (!res.ok) throw new Error('Credenciales inválidas');
  return res.json();
}

/* ===================== PACIENTE ===================== */

export async function getPerfilPaciente(usuarioId) {
  const res = await fetch(`${API}/api/paciente/perfil/${usuarioId}`);
  return res.json();
}

export async function getProgreso(pacienteId) {
  const res = await fetch(`${API}/api/paciente/progreso/${pacienteId}`);
  return res.json();
}

export async function postDosis(payload) {
  const res = await fetch(`${API}/api/paciente/dosis`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function postSintomas(payload) {
  const res = await fetch(`${API}/api/paciente/sintomas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getMensajesPaciente(usuarioId) {
  const res = await fetch(`${API}/api/paciente/mensajes/${usuarioId}`);
  return res.json();
}

export async function enviarMensajePaciente(payload) {
  const res = await fetch(`${API}/api/paciente/mensajes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

/* ===================== FAMILIAR ===================== */

export async function getDashboardFamiliar() {
  const res = await fetch(`${API}/api/familiar/dashboard`);
  return res.json();
}

export async function enviarRecordatorioFamiliar(pacienteUsuarioId) {
  const res = await fetch(`${API}/api/familiar/recordatorio`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pacienteUsuarioId }),
  });
  return res.json();
}

export async function getMensajesApoyo(usuarioId) {
  const res = await fetch(`${API}/api/familiar/mensajes/${usuarioId}`);
  return res.json();
}

export async function enviarMensajeApoyo(payload) {
  const res = await fetch(`${API}/api/familiar/mensajes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

/* ===================== DOCTOR ===================== */

export async function getDashboardDoctor() {
  const res = await fetch(`${API}/api/doctor/dashboard`);
  return res.json();
}

export async function getFichaDoctor(usuarioId) {
  const res = await fetch(`${API}/api/doctor/paciente/${usuarioId}`);
  return res.json();
}

export async function postObservacion(payload) {
  const res = await fetch(`${API}/api/doctor/observacion`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getMensajesDoctor(usuarioId) {
  const res = await fetch(`${API}/api/doctor/mensajes/${usuarioId}`);
  return res.json();
}

export async function enviarMensajeDoctor(payload) {
  const res = await fetch(`${API}/api/doctor/mensajes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

/* ===================== NOTIFICACIONES ===================== */

export async function getNotificaciones(usuarioId) {
  const res = await fetch(`${API}/api/notificaciones/${usuarioId}`);
  return res.json();
}

export async function crearNotificacion(payload) {
  const res = await fetch(`${API}/api/notificaciones`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function marcarNotificacionLeida(id) {
  const res = await fetch(`${API}/api/notificaciones/${id}/leer`, {
    method: 'PUT',
  });
  return res.json();
}

export async function leerTodasNotificaciones(usuarioId) {
  const res = await fetch(`${API}/api/notificaciones/leer-todas/${usuarioId}`, {
    method: 'PUT',
  });
  return res.json();
}

/* ===================== MENSAJES UNIFICADOS ===================== */

export async function getMensajesUnificados(usuarioId) {
  const res = await fetch(`${API}/api/mensajes/${usuarioId}`);
  return res.json();
}

export async function getConversacion(usuarioA, usuarioB) {
  const res = await fetch(`${API}/api/mensajes/entre/${usuarioA}/${usuarioB}`);
  return res.json();
}

export async function enviarMensajeUnificado(payload) {
  const res = await fetch(`${API}/api/mensajes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

export async function getUsuarios() {
  const res = await fetch(`${API}/api/mensajes/usuarios`);
  return res.json();
}