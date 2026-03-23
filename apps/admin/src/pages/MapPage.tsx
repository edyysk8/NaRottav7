import Layout from '../components/Layout';

export default function MapPage() {
  return (
    <Layout>
      <h1>Mapa operacional</h1>
      <div className="card" style={{ minHeight: 420 }}>
        <p>Integração OSM/Leaflet pode ser conectada aqui.</p>
        <p>Esta tela já está pronta para receber posições de motoristas via WebSocket.</p>
      </div>
    </Layout>
  );
}
