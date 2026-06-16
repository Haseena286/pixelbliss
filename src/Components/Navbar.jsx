import React from "react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar({ setSearch, setFilter }) {

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      setCartCount(cart.length);
    };

    updateCart();
    window.addEventListener("storage", updateCart);

    return () => window.removeEventListener("storage", updateCart);
  }, []);

  return (
    <div className="navbar">

      <h2>📸 PixelBliss</h2>

      <Link to="/">Home</Link>
      <Link to="/gallery">Gallery</Link>
      <Link to="/cart">Cart ({cartCount})</Link>

      

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Nature">Nature</option>
        <option value="Travel">Travel</option>
        <option value="Portrait">Portrait</option>
      </select>

    </div>
  );
}

export default Navbar;
