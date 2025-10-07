import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { ThemeContext } from "../ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const activeStyle = { textDecoration: "underline" };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="brand">Movie Explorer</Link>
        <NavLink to="/movies" style={({ isActive }) => isActive ? activeStyle : undefined}>Movies</NavLink>
      </div>
      <div className="nav-right">
        <button onClick={toggleTheme} className="toggle-btn">
          {theme === "light" ? "Dark" : "Light"} mode
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
