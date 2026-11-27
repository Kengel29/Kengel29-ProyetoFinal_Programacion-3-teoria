import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';
import { useUI } from './UI.jsx';

// Sesión: visitante (solo consulta) o administrador (token Bearer devuelto por /api/login).
const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const { toast, cerrar } = useUI();
  const [token, setToken] = useState(() => { try { return sessionStorage.getItem('tk'); } catch { return null; } });

  useEffect(() => { document.body.classList.toggle('es-admin', !!token); }, [token]);

  const entrar = async (usuario, clave) => {
    const r = await api('/login', { method: 'POST', body: { usuario, clave } });
    if (!r.ok) return r.data?.error || 'No se pudo entrar';
    setToken(r.data.token);
    try { sessionStorage.setItem('tk', r.data.token); } catch { /* sin sessionStorage */ }
    cerrar(); toast('Sesión de administrador iniciada ✔');
    return null;
  };
  const salir = useCallback(() => {
    setToken(null);
    try { sessionStorage.removeItem('tk'); } catch { /* sin sessionStorage */ }
    cerrar(); toast('Sesión cerrada');
  }, [cerrar, toast]);

  return <AuthCtx.Provider value={{ token, esAdmin: !!token, entrar, salir }}>{children}</AuthCtx.Provider>;
}
