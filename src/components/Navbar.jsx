import React, { useState } from 'react';
import { Sparkles, Phone, Clock, MapPin, Sun, Moon, Menu, X, Navigation, CalendarCheck } from 'lucide-react';
import { CLINIC_INFO } from '../config/clinicInfo';

export default function Navbar({ theme, toggleTheme, onOpenTracker }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Contact Bar */}
      <div className="top-bar">
        <div className="container top-bar-content">
          <div className="top-bar-left">
            <a href={CLINIC_INFO.phoneHref} className="top-info-item top-info-link">
              <Phone size={14} className="text-primary" />
              <span>Call Now: <strong>{CLINIC_INFO.phoneDisplay}</strong></span>
            </a>
            <div className="top-info-item">
              <Clock size={14} className="text-primary" />
              <span>{CLINIC_INFO.hours.shortSummary}</span>
            </div>
          </div>
          <div className="top-bar-right">
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="top-info-item top-info-link"
            >
              <MapPin size={14} className="text-primary" />
              <span>{CLINIC_INFO.addressShort}</span>
            </a>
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
            <li><a href="#doctors" className="nav-link">Our Doctor</a></li>
            <li><a href="#quiz" className="nav-link">Smile Quiz</a></li>
            <li><a href="#faq" className="nav-link">FAQ</a></li>
            <li><a href="#contact" className="nav-link">Hours &amp; Location</a></li>
          </ul>

          <div className="nav-actions">
            <button className="btn btn-secondary btn-sm desktop-tracker-btn" onClick={onOpenTracker}>
              <CalendarCheck size={16} />
              My Appointments
            </button>

            <button
              className="theme-toggle-btn mobile-only-control"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              className="theme-toggle-btn mobile-only-control"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer">
            <div className="container mobile-nav-inner">
              <a href="#services" className="mobile-nav-link" onClick={handleNavClick}>Services</a>
              <a href="#doctors" className="mobile-nav-link" onClick={handleNavClick}>Our Doctor</a>
              <a href="#quiz" className="mobile-nav-link" onClick={handleNavClick}>Smile Quiz</a>
              <a href="#faq" className="mobile-nav-link" onClick={handleNavClick}>FAQ</a>
              <a href="#contact" className="mobile-nav-link" onClick={handleNavClick}>Hours &amp; Location</a>

              <div className="mobile-nav-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenTracker();
                  }}
                >
                  <CalendarCheck size={16} />
                  My Appointments
                </button>
                <a
                  href={CLINIC_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                  onClick={handleNavClick}
                >
                  <Navigation size={16} />
                  Google Maps Directions
                </a>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="btn btn-secondary btn-sm"
                  onClick={handleNavClick}
                >
                  <Phone size={16} />
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
