import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const sections = ['Section A', 'Section B', 'Section C', 'Section D', 'Section E'];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo / Brand */}
        <div className="navbar-brand">
          <button
            className="brand-text"
            onClick={() => navigate('/')}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            RankingSys
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <ul className="navbar-nav">
            <li className="nav-item">
              <a href="#home" className="nav-link">Home</a>
            </li>
            <li className="nav-item dropdown" onMouseEnter={() => setIsDropdownOpen(true)} onMouseLeave={() => setIsDropdownOpen(false)}>
            
            
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link">About</a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Right Side Actions */}
        <div className="navbar-actions">
          <div className="search-container">
            <input type="text" placeholder="Search..." className="search-input" />
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div className="auth-container">
            <button
              className="auth-btn"
              onClick={() => navigate('/signup')}
            >
              <svg className="user-icon" width="18" height="18" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              Register
            </button>
            <button
              className="auth-btn"
              style={{ marginLeft: '0.5rem' }}
              onClick={() => navigate('/login')}
            >
              <svg className="user-icon" width="18" height="18" viewBox="0 0 24 24">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              Login
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={toggleMobileMenu}>
          <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'show' : ''}`}>
        <div className="mobile-nav">
          <a href="#home" className="mobile-nav-link">Home</a>
          <div className="mobile-dropdown">
            <button className="mobile-nav-link dropdown-toggle" onClick={toggleDropdown}>
              Sections
              <svg className={`dropdown-arrow ${isDropdownOpen ? 'rotated' : ''}`} width="12" height="12" viewBox="0 0 12 12">
                <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <div className={`mobile-dropdown-menu ${isDropdownOpen ? 'show' : ''}`}>
              {sections.map((section, index) => (
                <a key={index} href={`#section-${section.split(' ')[1].toLowerCase()}`} className="mobile-dropdown-item">
                  {section}
                </a>
              ))}
            </div>
          </div>
          <a href="#about" className="mobile-nav-link">About</a>
          <a href="#contact" className="mobile-nav-link">Contact Us</a>
          <div className="mobile-search">
            <input type="text" placeholder="Search..." className="mobile-search-input" />
          </div>
          <button
            className="mobile-auth-btn"
            onClick={() => {
              setIsMobileMenuOpen(false);
              navigate('/signup');
            }}
          >
            <svg className="user-icon" width="18" height="18" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
            Register
          </button>
          <button
            className="mobile-auth-btn"
            onClick={() => {
              setIsMobileMenuOpen(false);
              navigate('/login');
            }}
          >
            <svg className="user-icon" width="18" height="18" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
            Login
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;