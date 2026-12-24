import { useEffect } from 'react';
import { Play, Pause, Square } from 'lucide-react';
import { useA11y } from '../context/A11yContext';

const BOTON =
  'w-[26px] h-[26px] shrink-0 rounded-full text-white flex items-center justify-center active:scale-95 transition';

export default function BarraVoz() {
  const { leerPantalla, pausar, reanudar, detenerVoz } = useA11y();

  // Al cerrar sesión la barra desaparece: la voz también se calla
  useEffect(() => detenerVoz, []);

  return (
    <div data-no-leer className="flex flex-col items-center gap-0.5 shrink-0">
      <div className="flex items-center gap-[3px] bg-white border-2 border-gray-900 rounded-full p-[3px]">
        <button type="button" onClick={() => leerPantalla(true)} title="Leer pantalla" className={`${BOTON} bg-pink-500`}>
          <Play size={13} />
        </button>
        <button type="button" onClick={pausar} title="Pausar" className={`${BOTON} bg-amber-400`}>
          <Pause size={13} />
        </button>
        <button type="button" onClick={reanudar} title="Continuar" className={`${BOTON} bg-emerald-500`}>
          <Play size={13} />
        </button>
        <button type="button" onClick={detenerVoz} title="Detener" className={`${BOTON} bg-rose-500`}>
          <Square size={11} />
        </button>
      </div>
    </div>
  );
}
