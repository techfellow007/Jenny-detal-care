import React from 'react';
import { Calendar, Sparkles, Star, CheckCircle2 } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-animate-text">
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>Gentle, Patient-Focused Dentistry</span>
          </div>
          <h1 className="hero-title">
            Your Smile Deserves <br />
            <span>World-Class Care</span> & Comfort
          </h1>
          <p className="hero-description">
            Experience painless treatments, state-of-the-art 3D technology, and personalized care from top-rated dental specialists in a relaxing atmosphere.
          </p>

          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => onOpenBooking()}>
              <Calendar size={20} />
              Book Your Visit Now
            </button>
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
              <span>Trusted by Local Families</span>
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
            <div className="stat-item">
              <h4>5.0<Star size={18} fill="#F59E0B" color="#F59E0B" style={{ marginLeft: '4px' }} /></h4>
              <p>3 Google Reviews</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
