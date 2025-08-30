import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]); // array de tracks

  const addFavorite = (track) => {
    // evitar duplicados por trackId
    setFavorites((prev) =>
      prev.some((t) => t.trackId === track.trackId) ? prev : [...prev, track]
    );
  };

  const removeFavorite = (trackId) => {
    setFavorites((prev) => prev.filter((t) => t.trackId !== trackId));
  };

  const isFavorite = (trackId) => favorites.some((t) => t.trackId === trackId);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
