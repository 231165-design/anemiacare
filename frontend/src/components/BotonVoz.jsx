import { useEffect } from 'react';
import { Play, VolumeX } from 'lucide-react';
import { useA11y } from '../context/A11yContext';

export default function BotonVoz() {
  const { hablando, leerPantalla, detenerVoz } = useA11y();

  // Al cerrar sesión el botón desaparece: la voz también se calla
  useEffect(() => detenerVoz, []);

  return (
    <button
      type="button"
      data-no-leer
      onClick={() => (hablando ? detenerVoz() : leerPantalla(true))}
      title={hablando ? 'Apagar voz' : 'Leer pantalla'}
      className={`w-8 h-8 shrink-0 rounded-full border-2 flex items-center justify-center active:scale-95 transition ${
        hablando
          ? 'bg-rose-500 border-rose-600 text-white'
          : 'bg-purple-50 border-purple-200 text-purple-700'
      }`}
    >
      {hablando ? <VolumeX size={15} /> : <Play size={14} />}
    </button>
  );
}
