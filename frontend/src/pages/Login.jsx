import { useState } from 'react';
import { HeartPulse } from 'lucide-react';
import PhoneShell from '../components/PhoneShell';

export default function Login({ onLogin }) {
  const [id, setId] = useState('12345678');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin(id, pass);
    } catch {
      setError('Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  }

  return (
    <PhoneShell>
      <div className="flex-1 flex flex-col justify-center px-7">
        <div className="flex flex-col items-center mb-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-400 to-rose-300 flex items-center justify-center border-4 border-gray-900 shadow-[4px_4px_0_#1f2937] mb-4">
            <HeartPulse size={42} className="text-white" />
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900">AnemiaCare</h1>
          <p className="text-sm text-gray-500">Cuida tu tratamiento, cuida tu vida</p>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
              Correo o DNI
            </label>
            <input
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="mt-1 w-full border-2 border-gray-900 rounded-2xl px-4 py-3 text-center font-medium focus:outline-none focus:ring-4 focus:ring-pink-200"
              placeholder="Ej. 12345678"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">
              Contraseña
            </label>
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              className="mt-1 w-full border-2 border-gray-900 rounded-2xl px-4 py-3 text-center font-medium focus:outline-none focus:ring-4 focus:ring-pink-200"
              placeholder="••••••••"
            />
          </div>
          {error && (
            <p className="text-center text-rose-600 text-sm font-medium">{error}</p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold py-3 rounded-2xl border-2 border-gray-900 shadow-[4px_4px_0_#1f2937] hover:translate-y-0.5 transition disabled:opacity-60"
          >
            {loading ? 'Ingresando...' : 'INGRESAR'}
          </button>
        </form>

        <div className="mt-6 bg-pink-50 border-2 border-pink-200 rounded-2xl p-3">
          <p className="text-[11px] text-center text-pink-800 font-semibold mb-1">
            CUENTAS DEMO
          </p>
          <p className="text-[11px] text-center text-gray-600 leading-relaxed">
            Paciente: <b>12345678</b> · Familiar: <b>87654321</b> · Doctor:{' '}
            <b>11223344</b>
          </p>
        </div>
      </div>
    </PhoneShell>
  );
}