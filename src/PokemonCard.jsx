import { Link } from "react-router-dom";
function PokemonCard({ pokemon }) {
  const image = pokemon.sprites.other["official-artwork"].front_default;
  return (
    <Link to={`/pokemon/${pokemon.name}`} className="text-decoration-none">
      <div className="card text-center h-100">
        <img src={image} alt={pokemon.name} className="card-img-top p-3" />
        <div className="card-body">
          <small className="text-muted">#{pokemon.id}</small>
          <h5 className="card-title text-capitalize">{pokemon.name}</h5>
          <div className="mb-2">
            {pokemon.types.map((t) => (
              <span key={t.type.name} className="badge bg-secondary me-1">
                {t.type.name}
              </span>
            ))}
          </div>
          <p className="small mb-2">
            Taille : {pokemon.height / 10} m · Poids : {pokemon.weight / 10} kg
          </p>
          <p className="small mb-2">
            <strong>Capacités :</strong>{" "}
            {pokemon.abilities.map((a) => a.ability.name).join(", ")}
          </p>
          <ul className="list-unstyled small mb-0 text-start">
            {pokemon.stats.map((s) => (
              <li key={s.stat.name} className="d-flex justify-content-between">
                <span className="text-capitalize">{s.stat.name}</span>
                <strong>{s.base_stat}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Link>
  );
}

export default PokemonCard;