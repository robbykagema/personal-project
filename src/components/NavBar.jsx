import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = ({ isActive }) => 
    `font-semibold transition-colors duration-200 py-1 ${isActive ? "text-white border-b-2 border-white" : "text-amber-200/80 hover:text-white"}`;

  return (
    <nav className="bg-espresso text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-xl font-bold tracking-wide">☕ Java Script Coffee Admin</h1>
        <div className="flex gap-6">
          <NavLink to="/" end className={linkStyle}>Home</NavLink>
          <NavLink to="/products" className={linkStyle}>Inventory</NavLink>
          <NavLink to="/add-product" className={linkStyle}>Add Product</NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;