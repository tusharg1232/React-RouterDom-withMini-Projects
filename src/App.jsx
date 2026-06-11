import React from "react";
import { Routes, Route, Link } from "react-router-dom";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";

import Card from "./Projects/Card";
import Notes from "./Projects/Notes";
import Gallery from "./Projects/Gallery";

function App() {
  return (
    <div className="app">
      <h1 className="heading">
        React Router Learning
      </h1>

      <nav className="navbar">
        <Link className="navlink" to="/">
          Home
        </Link>

        <Link className="navlink" to="/About">
          About
        </Link>

        <Link className="navlink" to="/Contact">
          Contact
        </Link>

        <Link className="navlink" to="/Card">
          Company Cards
        </Link>

        <Link className="navlink" to="/Notes">
          Notes Diary
        </Link>

        <Link className="navlink" to="/Gallery">
          Random Gallery
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Card" element={<Card />} />
        <Route path="/Notes" element={<Notes />} />
        <Route path="/Gallery" element={<Gallery />} />
      </Routes>
    </div>
  );
}

export default App;