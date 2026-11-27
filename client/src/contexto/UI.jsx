import { createContext, useCallback, useContext, useEffect, useState } from 'react';

// Estado de la interfaz compartido: diálogo abierto, aviso temporal (toast) y tema claro/oscuro.
const UICtx = createContext(null);
export const useUI = () => useContext(UICtx);

export function UIProvider({ children }) {
  const [modal, setModal] = useState(null);       // null | {tipo:'login'|'vial'|'form', rec?, id?}
  const [aviso, setAviso] = useState('');
  const [tema, setTema] = useState(() => document.documentElement.dataset.theme || 'light');

  const abrir = useCallback(m => setModal(m), []);
  const cerrar = useCallback(() => setModal(null), []);
  const toast = useCallback(t => setAviso(t), []);

  useEffect(() => { if (!aviso) return; const id = setTimeout(() => setAviso(''), 2800); return () => clearTimeout(id); }, [aviso]);
  useEffect(() => { document.documentElement.dataset.theme = tema; }, [tema]);
  const alternarTema = () => {
    const t = tema === 'dark' ? 'light' : 'dark';
    setTema(t);
    try { localStorage.setItem('tema', t); } catch { /* almacenamiento no disponible */ }
  };

  return <UICtx.Provider value={{ modal, abrir, cerrar, aviso, toast, tema, alternarTema }}>{children}</UICtx.Provider>;
}
