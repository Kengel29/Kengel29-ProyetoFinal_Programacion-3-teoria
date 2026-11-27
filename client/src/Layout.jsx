import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useUI } from './contexto/UI.jsx';
import Banner from './componentes/Banner.jsx';
import Carretera from './componentes/Carretera.jsx';
import Choque from './componentes/Choque.jsx';
import Dialogos from './componentes/Dialogos.jsx';
import Encabezado from './componentes/Encabezado.jsx';
import Menu from './componentes/Menu.jsx';
import Pie from './componentes/Pie.jsx';

// Marco común de todas las páginas; cada ruta dibuja su contenido dentro de <Outlet />.
export default function Layout() {
  const { aviso, tema, alternarTema } = useUI();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0 }); }, [pathname]);
  const saltar = ev => { ev.preventDefault(); const m = document.getElementById('contenido'); m.focus(); m.scrollIntoView(); };
  return (
    <>
      <a className="salto" href="#contenido" onClick={saltar}>Saltar al contenido principal</a>
      <Encabezado />
      <Menu />
      <Banner />
      <Carretera />
      <main id="contenido" tabIndex={-1} key={pathname}><Outlet /></main>
      <Choque />
      <Pie />
      <Dialogos />
      <button id="tema" type="button" onClick={alternarTema}>{tema === 'dark' ? '☀️ Modo claro' : '🌙 Modo oscuro'}</button>
      <div id="toast" role="status" style={{ display: aviso ? 'block' : 'none' }}>{aviso}</div>
    </>
  );
}
