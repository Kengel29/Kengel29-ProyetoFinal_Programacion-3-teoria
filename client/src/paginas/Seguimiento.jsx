import { useDatos } from '../contexto/Datos.jsx';
import { useTitulo } from '../hooks.js';
import Estado from '../componentes/Estado.jsx';
import TarjetaZona from '../componentes/TarjetaZona.jsx';

export default function Seguimiento() {
  const { zonas } = useDatos();
  useTitulo('Seguimiento de la ruta');
  return (
    <div className="alt mapa" id="seguimiento">
      <section className="bq" aria-labelledby="t-s">
        <div className="cab"><div className="card" style={{ padding: '1rem 1.5rem .2rem' }}>
          <h1 id="t-s" style={{ fontSize: '2rem' }}>Seguimiento de la ruta</h1><p>Qué se cultiva en cada zona, cómo llegar y cómo está la carretera.</p>
        </div></div>
        <Estado><div className="grid">{zonas.map(z => <TarjetaZona key={z.id} zona={z} />)}</div></Estado>
      </section>
    </div>
  );
}
