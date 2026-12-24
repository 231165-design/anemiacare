let vocesDisponibles = [];
let vozSeleccionada = null;

const VOCES_PREFERIDAS = [
  'Google español',
  'Google español de Estados Unidos',
  'Microsoft Sabina',
  'Microsoft Laura',
  'Microsoft Helena',
  'Microsoft Pablo',
  'Microsoft Raul',
  'Paulina',
  'Mónica',
  'Monica',
  'Jorge',
  'Diego',
  'Samantha',
  'Karen',
];

export function cargarVoces() {
  return new Promise((resolve) => {
    const intentar = () => {
      const voces = window.speechSynthesis.getVoices();
      if (voces.length > 0) {
        vocesDisponibles = voces;
        vozSeleccionada = elegirMejorVoz(voces);
        resolve(voces);
      }
    };
    intentar();
    window.speechSynthesis.onvoiceschanged = () => {
      intentar();
      resolve(window.speechSynthesis.getVoices());
    };
  });
}

function elegirMejorVoz(voces) {
  const guardada = localStorage.getItem('ac_voz_nombre');
  if (guardada) {
    const encontrada = voces.find((v) => v.name === guardada);
    if (encontrada) return encontrada;
  }
  const espanol = voces.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (espanol.length === 0) return voces[0] || null;
  for (const prefijo of VOCES_PREFERIDAS) {
    const v = espanol.find((voz) =>
      voz.name.toLowerCase().includes(prefijo.toLowerCase())
    );
    if (v) return v;
  }
  const natural = espanol.find(
    (v) =>
      v.name.toLowerCase().includes('natural') ||
      v.name.toLowerCase().includes('neural')
  );
  return natural || espanol[0];
}

export function obtenerVoces() {
  return vocesDisponibles;
}

export function obtenerVozActual() {
  return vozSeleccionada;
}

export function seleccionarVoz(nombre) {
  const v = vocesDisponibles.find((x) => x.name === nombre);
  if (v) {
    vozSeleccionada = v;
    localStorage.setItem('ac_voz_nombre', nombre);
  }
}

const MESES =
  'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre|ene|feb|mar|abr|may|jun|jul|ago|sept|sep|set|oct|nov|dic';
const DIAS =
  'lunes|martes|miércoles|jueves|viernes|sábado|domingo|lun|mar|mié|jue|vie|sáb|dom';

// "12 de noviembre", "dom, 20 dic 2026", "domingo, 20 de diciembre"
const FECHA_CON_MES = new RegExp(
  `(?<!\\p{L})(?:(?:${DIAS})(?!\\p{L})\\.?,?\\s*)?\\d{1,2}\\s*(?:de\\s+)?(?:${MESES})(?!\\p{L})\\.?(?:\\s*(?:de\\s+|del\\s+)?\\d{4})?`,
  'giu'
);
// "20/12/2026, 20:57:00" y "2026-12-20T20:57:00"
const FECHA_NUMERICA =
  /\b(?:\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{2,4})(?:(?:T|,?\s+)\d{1,2}:\d{2}(?::\d{2}(?:\.\d+)?)?)?/g;
const EMOJIS =
  /[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200D\uFE0F\u20E3]/gu;

function quitarFechasYEmojis(texto) {
  return texto
    .replace(EMOJIS, ' ')
    .replace(FECHA_NUMERICA, ' ')
    .replace(FECHA_CON_MES, ' ');
}

export function humanizarTexto(texto) {
  return quitarFechasYEmojis(texto)
    .replace(/\b(\d{1,2}):(\d{2})\s*a\.?\s*m\.?/gi, (_, h) => `${parseInt(h, 10)} de la mañana`)
    .replace(/\b(\d{1,2}):(\d{2})\s*p\.?\s*m\.?/gi, (_, h) => {
      const hora = parseInt(h, 10);
      return `${hora > 12 ? hora - 12 : hora} de la tarde`;
    })
    .replace(/g\/dL/gi, 'gramos por decilitro')
    .replace(/mg/gi, 'miligramos')
    .replace(/\//g, ' ')
    .replace(/[-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// La lectura se hace por partes cortas: Chrome corta los textos largos y su
// pausa propia falla con varias voces, así que la pausa se controla aquí.
let partes = [];
let indice = 0;
let ajustes = {};
let enPausa = false;
let turno = 0; // descarta los avisos de una lectura ya cancelada
let locucion = null;

function dividir(texto, maximo = 140) {
  const trozos = [];
  let actual = '';
  for (const palabra of texto.split(' ')) {
    if (actual && actual.length + palabra.length + 1 > maximo) {
      trozos.push(actual);
      actual = palabra;
    } else {
      actual = actual ? `${actual} ${palabra}` : palabra;
    }
    if (/[.!?:]$/.test(palabra) && actual.length > 40) {
      trozos.push(actual);
      actual = '';
    }
  }
  if (actual) trozos.push(actual);
  return trozos;
}

function leerParte(miTurno) {
  if (miTurno !== turno) return;
  if (indice >= partes.length) {
    ajustes.onEnd?.();
    return;
  }
  const u = new SpeechSynthesisUtterance(partes[indice]);
  u.lang = vozSeleccionada?.lang || 'es-ES';
  u.voice = vozSeleccionada || null;
  u.rate = ajustes.velocidad ?? 0.92;
  u.pitch = ajustes.pitch ?? 1.08;
  u.volume = ajustes.volume ?? 1;
  u.onend = () => {
    if (miTurno !== turno) return;
    indice += 1;
    leerParte(miTurno);
  };
  u.onerror = (e) => {
    if (miTurno === turno) ajustes.onError?.(e);
  };
  locucion = u; // se guarda para que el navegador no la borre antes de terminar
  window.speechSynthesis.speak(locucion);
}

function iniciar() {
  turno += 1;
  const miTurno = turno;
  window.speechSynthesis.cancel();
  window.speechSynthesis.resume();
  // Chrome a veces ignora speak() justo después de cancel()
  setTimeout(() => leerParte(miTurno), 80);
}

export function hablarHumano(texto, opciones = {}) {
  if (!texto) return;
  partes = dividir(humanizarTexto(texto));
  indice = 0;
  ajustes = opciones;
  enPausa = false;
  opciones.onStart?.();
  iniciar();
}

export function detenerVozHumana() {
  turno += 1;
  partes = [];
  indice = 0;
  enPausa = false;
  window.speechSynthesis.cancel();
}

export function pausarVozHumana() {
  if (enPausa || indice >= partes.length) return;
  enPausa = true;
  turno += 1;
  window.speechSynthesis.cancel();
}

export function reanudarVozHumana() {
  if (!enPausa) return;
  enPausa = false;
  iniciar();
}
