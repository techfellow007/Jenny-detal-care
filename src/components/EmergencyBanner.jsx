import React from 'react';
import { Zap, Phone, AlertCircle, Calendar } from 'lucide-react';

export default function EmergencyBanner({ onOpenBooking }) {
  return (
    <section className="emergency-banner">
      <div className="container emergency-flex">
        <div className="emergency-info">
          <div className="emergency-pulse" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Zap size={22} color="#F59E0B" fill="#F59E0B" />
            <div>
              <strong style={{ fontSize: '1.1rem', letterSpacing: '0.02em' }}>Severe Toothache or Dental Trauma?</strong>
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>We hold priority same-day emergency slots open daily for urgent relief.</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href="tel:+917415174819"
            className="btn btn-sm"
            style={{ backgroundColor: '#ffffff', color: '#be123c', fontWeight: '700' }}
          >
            <Phone size={16} />
            Call Now: +91 74151 74819
          </a>
          <button
            className="btn btn-sm"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: '#ffffff', border: '1px solid rgba(255, 255, 255, 0.4)' }}
            onClick={() => onOpenBooking('emergency-dentistry')}
          >
            <Calendar size={16} />
            Book Urgent Slot
          </button>
        </div>
      </div>
    </section>
  );
}
