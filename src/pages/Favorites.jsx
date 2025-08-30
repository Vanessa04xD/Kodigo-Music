import { useFavorites } from "../context/FavoritesContext";
import TrackCard from "../components/TrackCard";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <section>
      <h2 className="mb-3">Tus favoritos</h2>
      {favorites.length === 0 ? (
        <p className="text-muted">Aún no tienes canciones en favoritos.</p>
      ) : (
        <div className="row">
          {favorites.map((track) => (
            <TrackCard key={track.trackId} track={track} />
          ))}
        </div>
      )}
    </section>
  );
}
