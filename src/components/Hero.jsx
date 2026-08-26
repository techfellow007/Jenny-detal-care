import React from 'react';
import { Calendar, Sparkles, ShieldCheck, Star, Award, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Hero({ onOpenBooking, onStartQuiz }) {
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
            <button className="btn btn-secondary btn-lg" onClick={onStartQuiz}>
              <Sparkles size={18} />
              Take 1-Min Smile Quiz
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
              <h4>4.9<Star size={18} fill="#F59E0B" color="#F59E0B" style={{ marginLeft: '4px' }} /></h4>
              <p>500+ Google Reviews</p>
            </div>
          </div>
        </div>

        <div className="hero-media hero-animate-media">
          <div className="hero-image-wrapper">
            <img src="/hero_dental_clinic.png" alt="Jenny Dental Care Clinic & Specialist" />
          </div>

          <div className="hero-floating-card card-1">
            <div className="floating-icon">
              <Award size={24} />
            </div>
            <div className="floating-text">
              <h5>Top Rated Clinic</h5>
              <p>Voted #1 Dental Practice 2025</p>
            </div>
          </div>

          <div className="hero-floating-card card-2">
            <div className="floating-icon" style={{ backgroundColor: 'var(--accent-gold-light)', color: 'var(--accent-gold)' }}>
              <ShieldCheck size={24} />
            </div>
            <div className="floating-text">
              <h5>100% Painless Tech</h5>
              <p>Laser & Gentle Anesthesia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
