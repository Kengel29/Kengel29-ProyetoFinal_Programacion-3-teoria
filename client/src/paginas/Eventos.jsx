import { useDatos } from '../contexto/Datos.jsx';
import { useTitulo } from '../hooks.js';
import BotonNuevo from '../componentes/BotonNuevo.jsx';
import Estado from '../componentes/Estado.jsx';
import TarjetaEvento from '../componentes/TarjetaEvento.jsx';

export default function Eventos() {
  const { eventos } = useDatos();
  useTitulo('Eventos de cosecha');
  return (
    <section id="novedades" className="bq" aria-labelledby="t-e">
      <div className="cab">
        <div><h1 id="t-e" style={{ fontSize: '2rem' }}>Eventos de cosecha</h1><p>Fechas y fiestas para visitar cada zona en su mejor momento.</p></div>
        <BotonNuevo rec="eventos" texto="Nuevo evento" />
      </div>
      <Estado>
        <div className="grid" aria-live="polite">
          {eventos.map(e => <TarjetaEvento key={e.id} evento={e} />)}
          {eventos.length === 0 && <p className="vacio">Aún no hay eventos publicados.</p>}
        </div>
      </Estado>
    </section>
  );
}
