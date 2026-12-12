import React from 'react';
import {
  Calendar,
  Sparkles,
  Star,
  CheckCircle2,
  MapPin,
  Navigation,
  Phone,
  Clock,
  MessageCircle
} from 'lucide-react';
import { CLINIC_INFO } from '../config/clinicInfo';
import { getClinicStatus } from '../utils/timeUtils';

export default function Hero({ onOpenBooking }) {
  const clinicStatus = getClinicStatus();

  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-animate-text">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Gentle, Patient-Focused Dentistry in Indore</span>
          </div>
          <h1 className="hero-title">
            Your Smile Deserves <br />
            <span>World-Class Care</span> &amp; Comfort
          </h1>
          <p className="hero-description">
            Experience painless treatments, modern 3D dental diagnostics, and personalized care from {CLINIC_INFO.leadDoctor} in a calm, hygienic clinic.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => onOpenBooking()}>
              <Calendar size={20} />
              Book Your Visit Now
            </button>
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-lg"
            >
              <Navigation size={18} />
              Get Directions
            </a>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <CheckCircle2 size={18} color="var(--primary)" />
              <span>Same-Day Emergency Slots</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <CheckCircle2 size={18} color="var(--primary)" />
              <span>Gentle, Pain-Free Care</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <CheckCircle2 size={18} color="var(--primary)" />
              <span>Trusted by Indore Families</span>
            </div>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <h4>15<span>+</span></h4>
              <p>Years Excellence</p>
            </div>
            <div className="stat-item">
              <h4>10k<span>+</span></h4>
              <p>Happy Patients</p>
            </div>
            <a
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="stat-item stat-item-link"
              title="Read Google Reviews"
            >
              <h4>5.0<Star size={18} fill="#F59E0B" color="#F59E0B" style={{ marginLeft: '4px' }} /></h4>
              <p>Google Reviews ↗</p>
            </a>
          </div>
        </div>

        {/* Clinic Quick Visit & Google Maps Card */}
        <aside className="hero-visit-card hero-animate-media" aria-label="Clinic status and quick directions">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--primary)' }}>
              Clinic Quick Guide
            </span>
            <div className={`status-pill ${clinicStatus.isOpen ? 'open' : 'closed'}`}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: clinicStatus.isOpen ? 'var(--primary)' : 'var(--accent-rose)' }} />
              <span>{clinicStatus.isOpen ? 'Open Now' : 'Closed Now'}</span>
            </div>
          </div>

          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.35rem' }}>{CLINIC_INFO.name}</h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
            {clinicStatus.statusText} • {clinicStatus.detailText}
          </p>

          <div className="hero-visit-list">
            <div className="hero-visit-item">
              <MapPin size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>Chhawni, A.B. Road, Indore</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  7/8, Parsi Mohalla, Opp. Govindram Seksariya Girls Hostel
                </span>
              </div>
            </div>

            <div className="hero-visit-item">
              <Clock size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>Clinic Hours</strong>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Mon–Fri: {CLINIC_INFO.hours.weekdays} | Sat: {CLINIC_INFO.hours.saturday}
                </span>
              </div>
            </div>

            <div className="hero-visit-item">
              <Phone size={18} color="var(--primary)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong style={{ display: 'block', fontSize: '0.88rem' }}>Direct Helpline</strong>
                <a href={CLINIC_INFO.phoneHref} style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600' }}>
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="hero-visit-actions">
            <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" style={{ flex: 1 }}>
              <Navigation size={15} />
              Google Maps
            </a>
            <a href={CLINIC_INFO.whatsappUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
              <MessageCircle size={15} />
              WhatsApp
            </a>
          </div>
          <a href="#contact" className="hero-map-jump-link">
            View Interactive Map &amp; Send Inquiry →
          </a>
        </aside>
      </div>
    </section>
  );
}
