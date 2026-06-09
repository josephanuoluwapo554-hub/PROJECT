import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";

const Navbar = () => {
  return (
    <div className="container">
      
      <div className="nav">
        <h1>Store</h1>

        <div className="links">
          <NavLink className={({ isActive}) => isActive ? "underline" : ""} to="/home">Home</NavLink>
          <NavLink className={({ isActive}) => isActive ? "underline" : ""} to="/products">Movies</NavLink>
          <NavLink className={({ isActive}) => isActive ? "underline" : ""} to="/last-search">Last Search</NavLink>

        </div>

      </div>

     
    </div>
  );
}
export default Navbar;