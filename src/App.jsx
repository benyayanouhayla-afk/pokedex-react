import React, { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "./SearchBar";
import TypeFilter from "./TypeFilter";;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./Nav";
import Home from "./pages/Home";
import PokemonDetails from "./pages/PokemonDetails";
import NotFound from "./pages/NotFound";

export default function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 useEffect(() => {
  axios
    .get("https://pokeapi.co/api/v2/pokemon?limit=80")
    .then((res) =>
      Promise.all(res.data.results.map((p) => axios.get(p.url)))
    )
    .then((responses) => setPokemons(responses.map((r) => r.data)))
    .catch(() => setError("Impossible de charger les Pokémon."))
    .finally(() => setLoading(false));
}, []);

  return (
    <BrowserRouter>
      <Nav />
      <div className="container py-4">
        <Routes>
          <Route
            path="/"
            element={<Home pokemons={pokemons} loading={loading} error={error} />}
          />
          <Route path="/pokemon/:name"
                    element={<PokemonDetails pokemons={pokemons} loading={loading} />}
/>
<Route path="/search" element={<SearchBar />} />
<Route path="/types" element={<TypeFilter />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}