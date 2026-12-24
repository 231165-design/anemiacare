import { createContext, useContext, useEffect, useState, useRef } from 'react';
import {
  cargarVoces,
  hablarHumano,
  detenerVozHumana,
  pausarVozHumana,
  reanudarVozHumana,
  humanizarTexto,
} from '../utils/voz';

const A11yContext = createContext();

export function A11yProvider({ children }) {
  const [modoLectura, setModoLectura] = useState(
    localStorage.getItem('ac_modo_lectura') === 'true'
  );
  const [altoContraste, setAltoContraste] = useState(
    localStorage.getItem('ac_alto_contraste') === 'true'
  );
  const [velocidad, setVelocidad] = useState(
    parseFloat(localStorage.getItem('ac_velocidad') || '0.92')
  );
  const [hablando, setHablando] = useState(false);

  const contenidoRef = useRef(null);

  // Cargar voces del sistema una sola vez
  useEffect(() => {
    cargarVoces();
  }, []);

  useEffect(() => {
    localStorage.setItem('ac_modo_lectura', modoLectura);
    localStorage.setItem('ac_alto_contraste', altoContraste);
    localStorage.setItem('ac_velocidad', velocidad);
  }, [modoLectura, altoContraste, velocidad]);

  function limpiarTexto(texto) {
    return texto
      .replace(/\s+/g, ' ')
      .replace(/[•·|]/g, ', ')
      .trim();
  }

  function extraerTextoPantalla() {
    if (!contenidoRef.current) return '';
    const clone = contenidoRef.current.cloneNode(true);
    clone.querySelectorAll('[data-no-leer], .status-bar, .app-header').forEach((el) => el.remove());
    // Une cada fragmento con un espacio para que la voz no pegue las palabras
    const recorrido = document.createTreeWalker(clone, NodeFilter.SHOW_TEXT);
    const partes = [];
    while (recorrido.nextNode()) partes.push(recorrido.currentNode.textContent);
    return limpiarTexto(partes.join(' '));
  }

  function decir(texto) {
    if (!texto) return;
    hablarHumano(texto, {
      velocidad,
      pitch: 1.08,
      onStart: () => setHablando(true),
      onEnd: () => setHablando(false),
      onError: () => setHablando(false),
    });
  }

  // Los avisos hablados automáticos quedan desactivados:
  // la voz solo suena cuando se presiona un botón de Play.
  const hablar = () => {};

  // Sin argumento significa que se cambió de pestaña: se calla la voz.
  // Los botones de Play envían un argumento y sí leen.
  function leerPantalla(manual) {
    if (!manual) {
      detenerVoz();
      return;
    }
    const texto = extraerTextoPantalla();
    if (texto) decir(texto);
  }

  function pausar() {
    pausarVozHumana();
  }

  function reanudar() {
    reanudarVozHumana();
  }

  function detenerVoz() {
    detenerVozHumana();
    setHablando(false);
  }

  return (
    <A11yContext.Provider
      value={{
        modoLectura,
        setModoLectura,
        altoContraste,
        setAltoContraste,
        velocidad,
        setVelocidad,
        hablando,
        hablar,
        leerPantalla,
        pausar,
        reanudar,
        detenerVoz,
        contenidoRef,
      }}
    >
      <div
        className={`${modoLectura ? 'modo-lectura' : ''} ${
          altoContraste ? 'alto-contraste' : ''
        }`}
      >
        <div ref={contenidoRef}>{children}</div>
      </div>
    </A11yContext.Provider>
  );
}

export function useA11y() {
  return useContext(A11yContext);
}