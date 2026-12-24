import { useEffect, useState } from 'react';
import { Wifi, BatteryFull, Signal } from 'lucide-react';

export default function PhoneShell({ children }) {
  const [hora, setHora] = useState('');

  useEffect(() => {
    const actualizar = () => {
      const now = new Date();
      setHora(
        now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
      );
    };
    actualizar();
    const t = setInterval(actualizar, 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="phone-frame">
        <div className="phone-notch" />
        <div className="status-bar" data-no-leer>
          <span>{hora}</span>
          <div className="flex items-center gap-1">
            <Signal size={13} />
            <Wifi size={13} />
            <BatteryFull size={15} />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}