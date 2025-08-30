import { useState } from "react";

export default function SearchForm({ onSearch }) {
  const [term, setTerm] = useState("");
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    // Validación manual: mínimo 2 caracteres
    if (term.trim().length < 2) {
      setError("Ingresa al menos 2 caracteres.");
      return;
    }
    setError("");
    onSearch(term.trim());
  };

  return (
    <form onSubmit={submit} className="row g-2 align-items-center mb-3">
      <div className="col-12 col-sm-9">
        <input
          type="text"
          className={`form-control ${error ? "is-invalid" : ""}`}
          placeholder="Buscar artistas o canciones (ej. Shakira, Coldplay)"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
        {error && <div className="invalid-feedback">{error}</div>}
      </div>
      <div className="col-12 col-sm-3 d-grid">
        <button className="btn btn-success" type="submit">Buscar</button>
      </div>
    </form>
  );
}
