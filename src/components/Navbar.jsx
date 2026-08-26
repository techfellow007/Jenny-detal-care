import React from 'react';
import { Sparkles, Phone, Clock, MapPin, Sun, Moon } from 'lucide-react';

const GOOGLE_MAPS_URL = 'https://www.google.com/maps?rlz=1C1GCEA_enIN1169IN1169&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KXkannkA_WI5MQYwUvM8tELa&daddr=7/8,+Parsi+Mohalla+Main+Rd,+Ushaganj,+Chhawni,+Indore,+Madhya+Pradesh+452001';

export default function Navbar({ theme, toggleTheme, onOpenTracker }) {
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
              <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">
                7/8, Parsi Mohalla, Chhawni, A.B. Road, Indore
              </a>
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
            <li><a href="#contact" className="nav-link">Hours & Location</a></li>
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button className="btn btn-secondary btn-sm" onClick={onOpenTracker}>
              My Appointments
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
          </div>
        </div>
      </header>
    </>
  );
}
