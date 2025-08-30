import { NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import logo from '../assets/logo.png';

export default function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
      <div className="container">
        <img src={logo} width="40" />
        <NavLink className="navbar-brand fw-bold" to="/">Kodigo Music</NavLink>
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div id="nav" className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Inicio</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/search">Buscar</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/favorites">
                Favoritos <span className="badge bg-primary">{favorites.length}</span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
