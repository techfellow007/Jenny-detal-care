import React from 'react';
import { Sparkles, Phone, Mail, MapPin, Calendar, Navigation, MessageCircle, Star } from 'lucide-react';
import { CLINIC_INFO } from '../config/clinicInfo';

export default function Footer({ onOpenBooking }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div>
            <a href="#" className="logo" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
              <div className="logo-icon">
                <Sparkles size={24} />
              </div>
              <span>Jenny<span className="logo-highlight">Dental</span>Care</span>
            </a>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: '1.6', marginBottom: '1.5rem', maxWidth: '340px' }}>
              {CLINIC_INFO.name} — Professional, affordable, and patient-focused dental services in Indore with modern equipment and a gentle approach.
            </p>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-sm" onClick={() => onOpenBooking()}>
                <Calendar size={16} />
                Book Appointment
              </button>
              <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                <Navigation size={15} />
                Directions
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#services">Services &amp; Treatments</a></li>
              <li><a href="#doctors">Our Specialist</a></li>
              <li><a href="#quiz">1-Minute Smile Quiz</a></li>
              <li><a href="#faq">Patient FAQ</a></li>
              <li><a href="#contact">Hours &amp; Map</a></li>
            </ul>
          </div>

          {/* Col 3: Dental Services */}
          <div>
            <h4>Popular Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Teeth Cleaning &amp; Scaling</a></li>
              <li><a href="#services">Laser Whitening</a></li>
              <li><a href="#services">Porcelain Veneers</a></li>
              <li><a href="#services">3D Guided Dental Implants</a></li>
              <li><a href="#services">Invisalign® Clear Aligners</a></li>
              <li><a href="#services">Painless Root Canal</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Location */}
          <div>
            <h4>Contact &amp; Location</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
              Emergency dental support &amp; same-day triage available.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="var(--primary)" />
                <a href={CLINIC_INFO.phoneHref} style={{ color: 'var(--text-muted)' }}>{CLINIC_INFO.phoneDisplay}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MessageCircle size={16} color="var(--primary)" />
                <a href={CLINIC_INFO.whatsappUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                  Chat on WhatsApp
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} color="var(--primary)" />
                <a href={CLINIC_INFO.emailHref} style={{ color: 'var(--text-muted)' }}>{CLINIC_INFO.email}</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: '3px' }} />
                <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                  {CLINIC_INFO.addressShort}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Star size={16} color="#F59E0B" />
                <a href={CLINIC_INFO.googleReviewsUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                  Google Reviews (5.0 ★)
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved. Designed with clinical excellence &amp; gentle patient care.</p>
        </div>
      </div>
    </footer>
  );
}
