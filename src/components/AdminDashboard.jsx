import React, { useEffect, useState } from 'react';
import { getApiUrl } from '../config/api';

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [bookingRes, enquiryRes] = await Promise.all([
          fetch(getApiUrl('/api/bookings')),
          fetch(getApiUrl('/api/enquiries'))
        ]);

        if (!bookingRes.ok || !enquiryRes.ok) {
          throw new Error('Could not load admin data');
        }

        const bookingData = await bookingRes.json();
        const enquiryData = await enquiryRes.json();

        setBookings(bookingData.bookings || []);
        setEnquiries(enquiryData.enquiries || []);
      } catch (err) {
        setError('Unable to load bookings and enquiries. Make sure the backend is running on port 5000.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const backToSite = () => {
    window.location.href = '/';
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a', fontFamily: 'Inter, sans-serif', padding: '2rem' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <p style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#0d9488', fontWeight: 700, marginBottom: '0.5rem' }}>
              Jenny Dental Care
            </p>
            <h1 style={{ fontSize: '2.3rem', margin: 0 }}>Admin Dashboard</h1>
          </div>

          <button
            onClick={backToSite}
            style={{
              background: '#0d9488',
              color: 'white',
              border: 'none',
              borderRadius: '999px',
              padding: '0.9rem 1.4rem',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            Back to Website
          </button>
        </div>

        {error && (
          <div style={{ background: '#fff1f2', border: '1px solid #fecdd3', color: '#881337', padding: '1rem 1.25rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
            {error}
          </div>
        )}

        {!loading && !error && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <StatCard label="Bookings" value={bookings.length} color="#0d9488" />
            <StatCard label="Enquiries" value={enquiries.length} color="#2563eb" />
            <StatCard label="Today" value={bookings.filter(b => b.date === new Date().toISOString().split('T')[0]).length} color="#f59e0b" />
          </div>
        )}

        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#475569' }}>Loading dashboard...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '1.5rem' }}>
            <Panel title="Recent Bookings">
              {bookings.length === 0 ? (
                <EmptyState text="No bookings yet." />
              ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {bookings.slice(0, 8).map((booking) => (
                    <div key={booking.id} style={{ border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem', background: '#fff' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                        <strong style={{ color: '#0f172a' }}>{booking.patientName}</strong>
                        <span style={{ background: '#ccfbf1', color: '#115e59', borderRadius: '999px', padding: '0.35rem 0.7rem', fontSize: '0.8rem', fontWeight: 700 }}>
                          {booking.bookingRef}
                        </span>
                      </div>
                      <div style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.7 }}>
                        <div>{booking.serviceTitle || 'General Consultation'}</div>
                        <div>{booking.doctorName || 'Clinic Doctor'}</div>
                        <div>{booking.date} • {booking.timeSlot}</div>
                        <div>{booking.phone} • {booking.email}</div>
                        {booking.notes ? <div>Notes: {booking.notes}</div> : null}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Panel>

            <Panel title="Recent Enquiries">
              {enquiries.length === 0 ? (
                <EmptyState text="No enquiries yet." />
              ) : (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  {enquiries.slice(0, 8).map((enquiry) => (
                    <div key={enquiry.id} style={{ border: '1px solid #e2e8f0', borderRadius: '14px', padding: '1rem', background: '#fff' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                        <strong>{enquiry.patientName}</strong>
                        <span style={{ color: '#475569', fontSize: '0.8rem' }}>{new Date(enquiry.sentAt).toLocaleDateString()}</span>
                      </div>
                      <div style={{ color: '#475569', fontSize: '0.9rem', lineHeight: 1.7 }}>
                        <div>{enquiry.email}</div>
                        <div>{enquiry.phone}</div>
                        <div style={{ marginTop: '0.5rem' }}><strong>Subject:</strong> {enquiry.subject}</div>
                        <div><strong>Message:</strong> {enquiry.message}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Panel>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div style={{ background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', padding: '1.2rem 1.4rem', boxShadow: '0 2px 10px rgba(15,23,42,0.04)' }}>
      <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</div>
      <div style={{ fontSize: '2rem', fontWeight: 800, color, marginTop: '0.4rem' }}>{value}</div>
    </div>
  );
}

function Panel({ title, children }) {
  return (
    <div style={{ background: '#fff', borderRadius: '18px', border: '1px solid #e2e8f0', padding: '1.25rem', boxShadow: '0 2px 10px rgba(15,23,42,0.04)' }}>
      <h2 style={{ marginBottom: '1rem', fontSize: '1.35rem' }}>{title}</h2>
      {children}
    </div>
  );
}

function EmptyState({ text }) {
  return <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>{text}</div>;
}
