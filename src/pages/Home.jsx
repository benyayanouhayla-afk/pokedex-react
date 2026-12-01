import PokemonCard from "../PokemonCard";

function Home({ pokemons, loading, error }) {
  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border" role="status"></div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div>
      <h1 className="mb-4">Pokédex</h1>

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

export default Home;