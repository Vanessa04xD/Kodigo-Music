import { useState } from "react";
import SearchForm from "../components/SearchForm.jsx";
import TrackCard from "../components/TrackCard.jsx";

export default function Search() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchItunes = async (term) => {
    try {
      setLoading(true);
      setResults([]);
      // iTunes API pública
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=song&limit=20`;
      const res = await fetch(url);
      const data = await res.json();
      setResults(data.results || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <h2 className="mb-3">Buscar música</h2>
      <SearchForm onSearch={searchItunes} />

      {loading && <p>Cargando...</p>}

      {!loading && results.length === 0 && (
        <p className="text-muted">Usa el buscador para encontrar canciones.</p>
      )}

      <div className="row">
        {results.map((track) => (
          <TrackCard key={track.trackId} track={track} />
        ))}
      </div>
    </section>
  );
}
