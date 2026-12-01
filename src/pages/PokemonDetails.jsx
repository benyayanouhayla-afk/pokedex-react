import { useParams, Link } from "react-router-dom";
import StatBar from "../StatBar";
function PokemonDetails({ pokemons, loading }) {
  const { name } = useParams();
  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border" role="status"></div>
      </div>
    );
  }
  const pokemon = pokemons.find((p) => p.name === name);

  if (!pokemon) {
    return (
      <div className="text-center mt-5">
        <p>Pokémon introuvable.</p>
        <Link to="/" className="btn btn-primary">
          Retour à l'accueil
        </Link>
      </div>
    );
  }
  const image = pokemon.sprites.other["official-artwork"].front_default;
  return (
    <div>
      <Link to="/" className="btn btn-outline-dark mb-4">
        ← Retour
      </Link>
      <div className="row align-items-center">
        <div className="col-md-5 text-center">
          <img src={image} alt={pokemon.name} className="img-fluid" />
        </div>
        <div className="col-md-7">
          <small className="text-muted">#{pokemon.id}</small>
          <h1 className="text-capitalize">{pokemon.name}</h1>
          <div className="mb-3">
            {pokemon.types.map((t) => (
              <span key={t.type.name} className="badge bg-secondary me-1">
                {t.type.name}
              </span>
            ))}
          </div>
          <p>
            <strong>Taille :</strong> {pokemon.height / 10} m
            <br />
            <strong>Poids :</strong> {pokemon.weight / 10} kg
          </p>
          <p>
            <strong>Capacités :</strong>{" "}
            {pokemon.abilities.map((a) => a.ability.name).join(", ")}
          </p>
          <h5 className="mt-4">Statistiques</h5>
          {pokemon.stats.map((s) => (
            <StatBar
              key={s.stat.name}
              label={s.stat.name}
              value={s.base_stat}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PokemonDetails;