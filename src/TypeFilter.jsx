import { useState, useEffect } from "react";
import axios from "axios";
import PokemonCard from "./PokemonCard";
function TypeFilter() {
  const [types, setTypes] = useState([]);       
  const [type, setType] = useState("");         
  const [pokemons, setPokemons] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    axios
      .get("https://pokeapi.co/api/v2/type")
      .then((res) =>
        setTypes(
          res.data.results
            .map((t) => t.name)
            .filter((n) => n !== "unknown" && n !== "shadow")
        )
      )
      .catch(() => setError("Impossible de charger les types."));
  }, []);
  function handleChange(e) {
    const selected = e.target.value;
    setType(selected);
    setError("");

    if (selected === "") {
      setPokemons([]);
      return;
    }

    setLoading(true);
    axios
      .get(`https://pokeapi.co/api/v2/type/${selected}`)
      .then((res) => {
        const first = res.data.pokemon.slice(0, 12);
        return Promise.all(first.map((p) => axios.get(p.pokemon.url)));
      })
      .then((responses) => setPokemons(responses.map((r) => r.data)))
      .catch(() => setError("Impossible de charger ce type."))
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <h1 className="mb-4">Filtrer par type</h1>

      <select className="form-select mb-4" value={type} onChange={handleChange}>
        <option value="">Choisir un type...</option>
        {types.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {loading && (
        <div className="text-center mt-4">
          <div className="spinner-border" role="status"></div>
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3">
        {pokemons.map((p) => (
          <div className="col-6 col-md-3" key={p.id}>
            <PokemonCard pokemon={p} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default TypeFilter;