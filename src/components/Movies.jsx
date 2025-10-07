import React, { useEffect, useState } from "react";
import { api } from "../api";
import MovieList from "./MovieList";

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    api.get("/shows")
      .then((res) => {
        if (!mounted) return;
        setMovies(res.data);
        setFiltered(res.data);
        setError(null);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error(err);
        setError("Failed to fetch movies");
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setFiltered(movies);
      return;
    }
    const f = movies.filter(m => (m.name || "").toLowerCase().includes(q));
    setFiltered(f);
  }, [query, movies]);

  return (
    <div>
      <h2>Movies</h2>

      <div style={{ marginBottom: 16 }}>
        <input
          placeholder="Search by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: 8, width: "100%", maxWidth: 420 }}
        />
      </div>

      {loading && <div>Loading movies...</div>}
      {error && <div style={{ color: "var(--accent)" }}>{error}</div>}

      {!loading && !error && filtered.length === 0 && (
        <div>No movies found.</div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <MovieList movies={filtered} />
      )}
    </div>
  );
}
