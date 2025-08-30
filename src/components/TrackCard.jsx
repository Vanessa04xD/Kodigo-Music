import { useFavorites } from "../context/FavoritesContext";

export default function TrackCard({ track }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const {
    trackId,
    trackName,
    artistName,
    artworkUrl100,
    collectionName,
    previewUrl
  } = track;

  const fav = isFavorite(trackId);

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
      <div className="card h-100">
        <img src={artworkUrl100} alt={trackName} className="card-img-top" />
        <div className="card-body d-flex flex-column">
          <h6 className="card-title mb-1">{trackName}</h6>
          <p className="text-muted mb-2">{artistName}</p>
          <p className="small mb-3">{collectionName}</p>

          {previewUrl && (
            <audio controls className="w-100 mb-3">
              <source src={previewUrl} type="audio/mpeg" />
            </audio>
          )}

          <button
            onClick={() => (fav ? removeFavorite(trackId) : addFavorite(track))}
            className={`btn ${fav ? "btn-outline-danger" : "btn-primary"} mt-auto`}
          >
            {fav ? "Quitar de favoritos" : "Agregar a favoritos"}
          </button>
        </div>
      </div>
    </div>
  );
}
