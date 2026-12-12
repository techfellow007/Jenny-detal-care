import React from 'react';
import { ExternalLink, MapPin, MessageSquarePlus, Star } from 'lucide-react';
import { CLINIC_INFO } from '../config/clinicInfo';

export default function Testimonials() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <div className="section-tag">
            <Star size={16} />
            <span>Patient Feedback</span>
          </div>
          <h2 className="section-title">Reviews on Google</h2>
          <p className="section-subtitle">
            Read patient experiences or share your own feedback for {CLINIC_INFO.name} in Indore directly on Google.
          </p>
        </div>

        <div className="google-reviews-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', marginBottom: '0.75rem' }}>
            {[...Array(5)].map((_, index) => (
              <Star key={index} size={22} fill="#F59E0B" color="#F59E0B" />
            ))}
          </div>
          <div style={{ fontSize: '1.65rem', fontWeight: '800', fontFamily: 'var(--font-heading)', marginBottom: '0.35rem' }}>
            5.0 Rated Dental Clinic on Google
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '540px', margin: '0 auto 1.5rem auto' }}>
            Patients appreciate gentle treatment, clean clinic hygiene, and clear guidance from {CLINIC_INFO.leadDoctor}.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <a
              className="btn btn-primary btn-sm"
              href={CLINIC_INFO.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={16} />
              Read Google Reviews
            </a>
            <a
              className="btn btn-secondary btn-sm"
              href={CLINIC_INFO.googleWriteReviewUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MessageSquarePlus size={16} />
              Write a Review
            </a>
            <a
              className="btn btn-secondary btn-sm"
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              <MapPin size={16} />
              View Clinic on Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
