import { useCallback, useRef } from 'react';
import { api } from './api.js';
import { useAuth } from './contexto/Auth.jsx';

// useApi: devuelve una función estable que llama a la API con el token vigente.
// Si el servidor responde 401 con sesión activa (token vencido), cierra la sesión.
export function useApi() {
  const { token, salir } = useAuth();
  const ref = useRef(token);
  ref.current = token;
  return useCallback(async (ruta, opciones = {}) => {
    const r = await api(ruta, { ...opciones, token: ref.current });
    if (r.status === 401 && ref.current) salir();
    return r;
  }, [salir]);
}

// Cambia el título de la pestaña según la página (ayuda a la accesibilidad y a la navegación).
import { useEffect } from 'react';
export function useTitulo(t) { useEffect(() => { document.title = t + ' | Cosecha Ruta'; }, [t]); }
