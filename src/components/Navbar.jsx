import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ onContactClick, onSkillsClick, onAboutClick, onProjectsClick }) => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid px-4">
        <div className="collapse navbar-collapse show" id="navbarNav">
          {/* Removed d-flex, flex-row, and gap-5 to let CSS handle the layout */}
          <ul className="navbar-nav custom-font align-items-center">
            <li className="nav-item">
              <Link to="/" className="nav-custom">Home</Link>
            </li>
            <li className="nav-item">
              <button onClick={onAboutClick} className="nav-custom">About</button>
            </li>
            <li className="nav-item">
              <button onClick={onSkillsClick} className="nav-custom">Skills</button>
            </li>
            <li className="nav-item">
              <button onClick={onProjectsClick} className="nav-custom">Projects</button>
            </li>
            <li className="nav-item">
              <button onClick={onContactClick} className="nav-custom">Contact</button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;