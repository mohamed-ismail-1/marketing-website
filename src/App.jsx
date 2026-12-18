import React from 'react';
import { BrowserRouter, Routes, Route, NavLink, Link } from 'react-router-dom';
import './App.css';

// Import your page components
import Home from './pages/Home';
import About from './pages/About';
import Service from './pages/Service';
import Contact from './pages/Contact';
import Product from './pages/Product';

function App() {
  return (
    <BrowserRouter>
      <header className="navbar">
        <div className="nav-container">
          {/* Brand Logo */}
          <Link to="/" className="nav-logo">
            Growth<span>Pulse Company</span>
          </Link>

          {/* Navigation Links */}
          <nav className="nav-menu">
            <NavLink to="/" end className="nav-link">
              Home
            </NavLink>
            <NavLink to="/about" className="nav-link">
              About
            </NavLink>
            <NavLink to="/service" className="nav-link">
              Services
            </NavLink>
            <NavLink to="/product" className="nav-link">
              Product
            </NavLink>
            <NavLink to="/contact" className="nav-link">
              Contact Us
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:id/:name" element={<Product />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
