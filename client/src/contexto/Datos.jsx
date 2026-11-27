import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useApi } from '../hooks.js';

// Datos del servidor: Usuario → React → API REST → datos → respuesta → actualización de la interfaz.
const DatosCtx = createContext(null);
export const useDatos = () => useContext(DatosCtx);
const RECURSOS = ['zonas', 'cultivos', 'eventos', 'alertas'];

export function DatosProvider({ children }) {
  const llamar = useApi();
  const [d, setD] = useState({ zonas: [], cultivos: [], eventos: [], alertas: [] });
  const [estado, setEstado] = useState('cargando'); // cargando | ok | error
  const [error, setError] = useState('');

  const cargar = useCallback(async () => {
    const r = await Promise.all(RECURSOS.map(x => llamar('/' + x)));
    const fallo = r.find(x => !x.ok);
    if (fallo) { setError(fallo.data?.error || 'Error al cargar los datos'); setEstado('error'); return; }
    setD(Object.fromEntries(RECURSOS.map((k, i) => [k, r[i].data.datos])));
    setEstado('ok');
  }, [llamar]);
  useEffect(() => { cargar(); }, [cargar]);

  // Crear (sin id) o actualizar (con id). Devuelve la respuesta para que el formulario muestre errores.
  const guardar = async (rec, id, body) => {
    const r = await llamar(id ? `/${rec}/${id}` : `/${rec}`, { method: id ? 'PATCH' : 'POST', body });
    if (r.ok) await cargar();
    return r;
  };
  const eliminar = async (rec, id) => {
    const r = await llamar(`/${rec}/${id}`, { method: 'DELETE' });
    if (r.ok) await cargar();
    return r;
  };
  const nombreZona = id => d.zonas.find(z => z.id === id)?.nombre || '';

  return <DatosCtx.Provider value={{ ...d, estado, error, cargar, guardar, eliminar, nombreZona }}>{children}</DatosCtx.Provider>;
}
