import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';


function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-title">💼 AiFin Advisor</div>
      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/financial-path">Financial Path</Link>
        <Link to="/financial-literacy">Financial Literacy</Link>
        <Link to="/money-matters" className="nav-link">Money Matters</Link>
        <Link to="/calculators">Calculators</Link>
        <Link to="/stock-analyzer">Stock Analyzer</Link>

      </div>
    </nav>
  );
}

export default Navbar;
