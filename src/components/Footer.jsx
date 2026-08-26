import React from 'react';
import { Sparkles, Phone, Mail, MapPin, Heart, Calendar } from 'lucide-react';

const GOOGLE_MAPS_URL = 'https://www.google.com/maps?rlz=1C1GCEA_enIN1169IN1169&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KXkannkA_WI5MQYwUvM8tELa&daddr=7/8,+Parsi+Mohalla+Main+Rd,+Ushaganj,+Chhawni,+Indore,+Madhya+Pradesh+452001';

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
              Jenny Dental Care — Professional, affordable, and patient-focused dental services with modern equipment and a gentle approach.
            </p>

            <button className="btn btn-primary btn-sm" onClick={() => onOpenBooking()}>
              <Calendar size={16} />
              Book Appointment Online
            </button>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li><a href="#services">Services & Pricing</a></li>
              <li><a href="#transformations">Smile Transformations</a></li>
              <li><a href="#doctors">Our Specialists</a></li>
              <li><a href="#contact">Hours & Directions</a></li>
            </ul>
          </div>

          {/* Col 3: Dental Services */}
          <div>
            <h4>Popular Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Teeth Cleaning & Scaling</a></li>
              <li><a href="#services">Laser Whitening</a></li>
              <li><a href="#services">Porcelain Veneers</a></li>
              <li><a href="#services">3D Guided Dental Implants</a></li>
              <li><a href="#services">Invisalign® Clear Aligners</a></li>
              <li><a href="#services">Painless Root Canal</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Newsletter */}
          <div>
            <h4>Contact & Triage</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
              Emergency line available 24 hours a day, 7 days a week.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={16} color="var(--primary)" />
                <a href="tel:+917415174819" style={{ color: 'var(--text-muted)' }}>+91 74151 74819</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={16} color="var(--primary)" />
                <a href="mailto:techfellow007@gmail.com" style={{ color: 'var(--text-muted)' }}>techfellow007@gmail.com</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} color="var(--primary)" />
                <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>
                  Parsi Mohalla, Chhawni, A.B. Road, Indore
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Jenny Dental Care. All rights reserved. Designed with clinical excellence & gentle patient care.</p>
        </div>
      </div>
    </footer>
  );
}
