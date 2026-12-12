import React from 'react';
import { DOCTORS_DATA } from '../data/doctorsData';
import { Star, Award, Calendar, UserCheck, UserRound } from 'lucide-react';

export default function Doctors({ onOpenBooking }) {
  return (
    <section id="doctors" className="section-padding" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <UserCheck size={16} />
            <span>Experienced Specialists</span>
          </div>
          <h2 className="section-title">Meet Our Dental Care Experts</h2>
          <p className="section-subtitle">
            Our team of board-certified dentists and orthodontists combine decades of clinical experience with compassionate patient care.
          </p>
        </div>

        <div className="doctors-grid">
          {DOCTORS_DATA.map(doc => (
            <div key={doc.id} className="doctor-card">
              <div className="doctor-img-box">
                <div className="doctor-photo-placeholder" aria-hidden="true">
                  <UserRound size={72} strokeWidth={1.25} />
                </div>
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '12px',
                    backgroundColor: 'rgba(15, 23, 42, 0.85)',
                    backdropFilter: 'blur(4px)',
                    color: '#ffffff',
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}
                >
                  <Star size={14} fill="#F59E0B" color="#F59E0B" />
                  <span>{doc.rating.toFixed(1)} • {doc.experience}</span>
                </div>
              </div>

              <div className="doctor-content">
                <div className="doctor-role">{doc.role}</div>
                <h3 className="doctor-name">{doc.name}</h3>

                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Award size={16} color="var(--primary)" />
                  <span>{doc.education}</span>
                </div>

                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.25rem', lineHeight: '1.5' }}>
                  {doc.bio}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                  {doc.specialties.map((spec, idx) => (
                    <span key={idx} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', fontWeight: '600' }}>
                      {spec}
                    </span>
                  ))}
                </div>

                <button className="btn btn-primary btn-sm" style={{ width: '100%' }} onClick={() => onOpenBooking(null, doc.id)}>
                  <Calendar size={16} />
                  Book Appointment with {doc.name.split(',')[0]}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
