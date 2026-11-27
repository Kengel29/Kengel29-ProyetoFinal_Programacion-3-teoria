import { HashRouter, Route, Routes } from 'react-router-dom';
import { UIProvider } from './contexto/UI.jsx';
import { AuthProvider } from './contexto/Auth.jsx';
import { DatosProvider } from './contexto/Datos.jsx';
import Layout from './Layout.jsx';
import Inicio from './paginas/Inicio.jsx';
import Eventos from './paginas/Eventos.jsx';
import Seguimiento from './paginas/Seguimiento.jsx';
import Puntos from './paginas/Puntos.jsx';
import CalendarioPagina from './paginas/CalendarioPagina.jsx';

export default function App() {
  return (
    <UIProvider><AuthProvider><DatosProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="eventos" element={<Eventos />} />
            <Route path="seguimiento" element={<Seguimiento />} />
            <Route path="puntos" element={<Puntos />} />
            <Route path="calendario" element={<CalendarioPagina />} />
            <Route path="*" element={<Inicio />} />
          </Route>
        </Routes>
      </HashRouter>
    </DatosProvider></AuthProvider></UIProvider>
  );
}
