import React, { useState } from 'react';
import { Search, AlertCircle, Trash2, X, Navigation } from 'lucide-react';
import { CLINIC_INFO } from '../config/clinicInfo';

export default function AppointmentTracker({ isOpen, onClose }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundBookings, setFoundBookings] = useState([]);

  if (!isOpen) return null;

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    const savedBookings = JSON.parse(localStorage.getItem('jenny_dental_appointments') || '[]');
    const term = searchTerm.trim().toLowerCase();

    const matches = savedBookings.filter(b =>
      b.phone.toLowerCase().includes(term) ||
      b.bookingRef.toLowerCase().includes(term) ||
      b.patientName.toLowerCase().includes(term)
    );

    setFoundBookings(matches);
    setSearched(true);
  };

  const handleCancelBooking = (refId) => {
    const savedBookings = JSON.parse(localStorage.getItem('jenny_dental_appointments') || '[]');
    const updated = savedBookings.filter(b => b.bookingRef !== refId);
    localStorage.setItem('jenny_dental_appointments', JSON.stringify(updated));
    setFoundBookings(foundBookings.filter(b => b.bookingRef !== refId));
  };

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-container" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close appointment tracker">
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>Appointment Lookup Portal</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>
            Enter your Phone Number, Name, or Booking Reference ID (e.g. JDC-9281) to view or manage your appointment.
          </p>
        </div>

        <form onSubmit={handleSearch} className="tracker-search-form">
          <input
            type="text"
            required
            placeholder="Enter Phone Number or Reference ID..."
            className="form-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            <Search size={18} />
            Search
          </button>
        </form>

        {searched && (
          <div>
            {foundBookings.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {foundBookings.map(b => (
                  <div key={b.bookingRef} style={{ padding: '1.25rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-alt)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
                      <span className="status-pill open">Confirmed Visit</span>
                      <strong style={{ color: 'var(--primary)', fontFamily: 'monospace', fontSize: '1rem' }}>{b.bookingRef}</strong>
                    </div>

                    <h4 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{b.serviceTitle}</h4>

                    <div className="modal-grid-2" style={{ gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                      <div>Doctor: <strong style={{ color: 'var(--text-main)' }}>{b.doctorName}</strong></div>
                      <div>Patient: <strong style={{ color: 'var(--text-main)' }}>{b.patientName}</strong></div>
                      <div>Date: <strong style={{ color: 'var(--text-main)' }}>{b.date}</strong></div>
                      <div>Time Slot: <strong style={{ color: 'var(--text-main)' }}>{b.timeSlot}</strong></div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                      <a
                        href={CLINIC_INFO.googleMapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        <Navigation size={14} />
                        Clinic Directions
                      </a>
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ color: 'var(--accent-rose)', borderColor: 'var(--accent-rose-light)' }}
                        onClick={() => handleCancelBooking(b.bookingRef)}
                      >
                        <Trash2 size={14} />
                        Cancel Appointment
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', backgroundColor: 'var(--bg-alt)', borderRadius: 'var(--radius-md)', color: 'var(--text-muted)' }}>
                <AlertCircle size={32} color="var(--accent-rose)" style={{ margin: '0 auto 0.5rem auto' }} />
                <p>No active appointments found matching &ldquo;{searchTerm}&rdquo;.</p>
                <p style={{ fontSize: '0.85rem', marginTop: '0.4rem' }}>
                  Need help? Call us at <a href={CLINIC_INFO.phoneHref} style={{ color: 'var(--primary)', fontWeight: '600' }}>{CLINIC_INFO.phoneDisplay}</a>.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
