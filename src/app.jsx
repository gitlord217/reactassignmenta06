import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Movies from "./components/Movies";
import MovieDetails from "./components/MovieDetails";

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "1rem", maxWidth: 1100, margin: "0 auto" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/MovieDetails/:id" element={<MovieDetails />} />
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </main>
    </>
  );
}
