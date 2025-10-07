import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    api.get(`/shows/${id}`)
      .then(res => {
        setMovie(res.data);
        setError(null);
      })
      .catch(err => {
        console.error(err);
        setError("Failed to fetch movie details");
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div>Loading movie details...</div>;
  if (error) return <div style={{ color: "var(--accent)" }}>{error}</div>;
  if (!movie) return <div>No details available.</div>;

  return (
    <div>
      <Link to="/movies">← Back to movies</Link>
      <h2>{movie.name}</h2>
      <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginTop: 12 }}>
        <div style={{ width: 240 }}>
          {movie.image?.original ? (
            <img src={movie.image.original} alt={movie.name} style={{ width: "100%", borderRadius: 8 }} />
          ) : <div style={{ width: "100%", height: 320, background: "var(--muted)", borderRadius: 8 }} />}
        </div>

        <div style={{ flex: 1 }}>
          <p><strong>Language:</strong> {movie.language || "Unknown"}</p>
          <p><strong>Rating:</strong> {movie.rating?.average ?? "N/A"}</p>
          <p><strong>Genres:</strong> {(movie.genres && movie.genres.length) ? movie.genres.join(", ") : "—"}</p>
          <div>
            <strong>Summary:</strong>
            <div dangerouslySetInnerHTML={{ __html: movie.summary || "<i>No summary.</i>" }} />
          </div>
          <p><strong>Premiered:</strong> {movie.premiered || "—"}</p>
          <p><strong>Status:</strong> {movie.status || "—"}</p>
        </div>
      </div>
    </div>
  );
}
