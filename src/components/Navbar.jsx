import React, { useState, useEffect } from 'react';
import { Sparkles, Phone, Clock, MapPin, Sun, Moon, Menu, X, Calendar } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, onOpenBooking, onOpenTracker }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const handleNavClick = (e) => {
    closeMenu();
  };

  return (
    <>
      {/* Top Contact Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
            <div className="top-info-item">
              <Phone size={14} className="text-primary" />
              <span>Call Now: <strong>+91 74151 74819</strong></span>
            </div>
            <div className="top-info-item">
              <Clock size={14} className="text-primary" />
              <span>Mon-Fri: 8am-7pm | Sat: 9am-4pm</span>
            </div>
          </div>
          <div className="top-bar-right">
            <div className="top-info-item">
              <MapPin size={14} className="text-primary" />
              <span>7/8, Parsi Mohalla, Chhawni, A.B. Road, Indore</span>
            </div>
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="header">
        <div className="container nav-container">
          <a href="#" className="logo">
            <div className="logo-icon">
              <Sparkles size={24} />
            </div>
            <span>Jenny<span className="logo-highlight">Dental</span>Care</span>
          </a>

          {/* Desktop Links */}
          <ul className="nav-links">
            <li><a href="#services" className="nav-link">Services</a></li>
            <li><a href="#transformations" className="nav-link">Before & After</a></li>
            <li><a href="#quiz" className="nav-link">Smile Quiz</a></li>
            <li><a href="#estimator" className="nav-link">Cost Calculator</a></li>
            <li><a href="#contact" className="nav-link">Hours & Location</a></li>
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn btn-secondary btn-sm" onClick={onOpenTracker}>
              My Appointments
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => onOpenBooking()}>
              <Calendar size={16} />
              Book Appointment
            </button>
            {/* Mobile theme toggle */}
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              aria-label="Toggle Theme"
              style={{ display: 'none' }}
              id="mobile-theme-toggle"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              <Menu size={26} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      <div className={`mobile-menu-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <button className="mobile-menu-close" onClick={closeMenu} aria-label="Close Menu">
          <X size={24} />
        </button>

        {/* Logo in mobile menu */}
        <a href="#" className="logo" style={{ marginBottom: '2.5rem' }} onClick={closeMenu}>
          <div className="logo-icon">
            <Sparkles size={24} />
          </div>
          <span>Jenny<span className="logo-highlight">Dental</span>Care</span>
        </a>

        <div className="mobile-menu-links">
          <a href="#services" onClick={handleNavClick}>Services</a>
          <a href="#transformations" onClick={handleNavClick}>Before & After</a>
          <a href="#quiz" onClick={handleNavClick}>Smile Quiz</a>
          <a href="#estimator" onClick={handleNavClick}>Cost Calculator</a>
          <a href="#contact" onClick={handleNavClick}>Hours & Location</a>
        </div>

        <div className="mobile-menu-actions">
          <button className="btn btn-secondary btn-sm" onClick={() => { onOpenTracker(); closeMenu(); }}>
            My Appointments
          </button>
          <button className="btn btn-primary btn-sm" onClick={() => { onOpenBooking(); closeMenu(); }}>
            <Calendar size={16} />
            Book Appointment
          </button>
        </div>

        {/* Theme toggle in mobile menu */}
        <button
          className="theme-toggle-btn"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          aria-label="Toggle Theme"
          style={{ marginTop: '1.5rem' }}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </>
  );
}
