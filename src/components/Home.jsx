import React, { useContext } from "react";
import { ThemeContext } from "../ThemeContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { theme } = useContext(ThemeContext);

  return (
    <div>
      <h1>Welcome to Movie Explorer</h1>
      <p>Browse movies fetched from TVMaze API. Current theme: <strong>{theme}</strong>.</p>
      <p>
        <Link to="/movies">Go to Movies →</Link>
      </p>
    </div>
  );
}
