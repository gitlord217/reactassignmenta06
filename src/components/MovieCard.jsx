import React from "react";
import { Link } from "react-router-dom";

export default function MovieCard({ movie }) {
  const rating = movie.rating?.average ?? "N/A";
  const img = movie.image?.medium;

  return (
    <article className="card">
      <Link to={`/MovieDetails/${movie.id}`} className="card-link">
        <div className="poster">
          {img ? <img src={img} alt={movie.name} /> : <div className="no-image">No Image</div>}
        </div>
        <div className="card-body">
          <h3 className="card-title">{movie.name}</h3>
          <p><strong>Language:</strong> {movie.language || "Unknown"}</p>
          <p><strong>Rating:</strong> {rating}</p>
        </div>
      </Link>
    </article>
  );
}
