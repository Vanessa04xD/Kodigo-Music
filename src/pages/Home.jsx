import tresdlogo from '../assets/tres-de.png';


export default function Home() {
  return (
    <section className="text-center" >
      <h1 className="fw-bold">Bienvenido a Kodigo Music</h1>
      <p className="text-muted">
        Explora música, busca tus artistas favoritos y guarda pistas en tu lista.
      </p>
              <img src={tresdlogo} width="450" />
      
    </section>
  );
}
