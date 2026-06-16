import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { useState } from "react";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Gallery from "./Pages/Gallery";
import Cart from "./Pages/Cart";
import "./App.css";
import Imagecard from "./Components/Imagecard";
function App() {


  const [filter, setFilter] = useState("All");

  return (
    <Router>

      <Navbar setFilter={setFilter} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery filter={filter} />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>

    </Router>
  );
}

export default App;
