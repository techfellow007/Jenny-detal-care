import React, { useState } from 'react';
import { Sparkles, Phone, Clock, MapPin, Sun, Moon, Menu, X, Calendar } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, onOpenBooking, onOpenTracker }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div style={{
            backgroundColor: 'var(--bg-surface)',
            borderBottom: '1px solid var(--border)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#transformations" onClick={() => setMobileMenuOpen(false)}>Before & After</a>
            <a href="#quiz" onClick={() => setMobileMenuOpen(false)}>Smile Quiz</a>
            <a href="#estimator" onClick={() => setMobileMenuOpen(false)}>Cost Calculator</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Hours & Location</a>
          </div>
        )}
      </header>
    </>
  );
}
