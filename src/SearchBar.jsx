import { useState } from "react";
import axios from "axios";
import PokemonCard from "./PokemonCard";

function SearchBar() {
  const [name, setName] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") return;
    setError("");
    axios
      .get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase().trim()}`)
      .then((res) => setResult(res.data))
      .catch(() => {
        setResult(null);
        setError("Aucun Pokémon trouvé avec ce nom.");
      });
  }

  return (
    <div>
      <h1 className="mb-4">Recherche</h1>

      <form onSubmit={handleSubmit} className="d-flex gap-2 mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Nom du Pokémon (ex : pikachu)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button className="btn btn-primary">Chercher</button>
      </form>

      {error && <div className="alert alert-warning">{error}</div>}

      {result && (
        <div className="row">
          <div className="col-6 col-md-3">
            <PokemonCard pokemon={result} />
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;