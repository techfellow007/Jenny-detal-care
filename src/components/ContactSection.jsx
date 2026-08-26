import React, { useState } from 'react';
import { getClinicStatus } from '../utils/timeUtils';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Globe, Navigation, Star } from 'lucide-react';
import { canSendEmail, EMAILJS_CONFIG } from '../config/emailConfig';
import { getApiUrl } from '../config/api';

const GOOGLE_MAPS_URL = 'https://www.google.com/maps?rlz=1C1GCEA_enIN1169IN1169&um=1&ie=UTF-8&fb=1&gl=in&sa=X&geocode=KXkannkA_WI5MQYwUvM8tELa&daddr=7/8,+Parsi+Mohalla+Main+Rd,+Ushaganj,+Chhawni,+Indore,+Madhya+Pradesh+452001';
const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=jenny+dental+care+INDORE&rlz=1C1GCEA_enIN1169IN1169&oq=Jenny+dental&gs_lcrp=EgZjaHJvbWUqCAgBEEUYJxg7MgYIABBFGDkyCAgBEEUYJxg7MggIAhBFGCcYOzIHCAMQABiABDIKCAQQABgKGBYYHjIGCAUQRRg8MgYIBhBFGDwyBggHEEUYPdIBCDYyMzdqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3962fd00799e1a79:0xda42b43cf3523006,1,,,';

export default function ContactSection() {
  const clinicStatus = getClinicStatus();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const messageRecord = {
      id: Date.now(),
      patientName: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject || 'General enquiry',
      message: formData.message,
      doctorName: 'Dr. Preeti Kaushal, BDS',
      sentAt: new Date().toISOString()
    };

    const existingMessages = JSON.parse(localStorage.getItem('jenny_dental_messages') || '[]');
    localStorage.setItem('jenny_dental_messages', JSON.stringify([messageRecord, ...existingMessages]));

    try {
      const response = await fetch(getApiUrl('/api/enquiries'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(messageRecord)
      });

      if (!response.ok) {
        throw new Error('Enquiry API request failed');
      }
    } catch (error) {
      console.warn('Backend enquiry save failed, continuing in demo mode.', error);
    }

    try {
      if (canSendEmail() && window.emailjs) {
        await window.emailjs.send(
          EMAILJS_CONFIG.serviceId,
          EMAILJS_CONFIG.enquiryTemplateId,
          {
            to_email: EMAILJS_CONFIG.toEmail,
            to_name: EMAILJS_CONFIG.toName,
            patient_name: messageRecord.patientName,
            patient_email: messageRecord.email,
            patient_phone: messageRecord.phone,
            enquiry_subject: messageRecord.subject,
            enquiry_message: messageRecord.message,
            doctor_name: messageRecord.doctorName
          },
          EMAILJS_CONFIG.publicKey
        );
      }
    } catch (error) {
      console.warn('EmailJS enquiry notification failed, continuing in demo mode.', error);
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <MapPin size={16} />
            <span>Visit Our Modern Clinic</span>
          </div>
          <h2 className="section-title">Hours & Location</h2>
          <p className="section-subtitle">
            Conveniently located on A.B. Road, Chhawni, Indore. Easy access and parking available.
          </p>
        </div>

        <div className="contact-grid">
          {/* Clinic Details & Operating Hours */}
          <div style={{ backgroundColor: 'var(--bg-surface)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.4rem' }}>Practice Information</h3>
              <div className={`status-pill ${clinicStatus.isOpen ? 'open' : 'closed'}`}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: clinicStatus.isOpen ? 'var(--primary)' : 'var(--accent-rose)' }} />
                <span>{clinicStatus.statusText}</span>
              </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              {clinicStatus.detailText}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>Address</strong>
                  <a href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    7/8, Parsi Mohalla, Chhawni, A.B. Road, Opp. Govindram Seksariya Girls Hostel, Indore (M.P.)
                  </a>
                </div>
              </div>

              <div className="clinic-actions" aria-label="Google business links">
                <a className="btn btn-secondary btn-sm" href="/" aria-label="Open Jenny Dental Care website">
                  <Globe size={16} />
                  Website
                </a>
                <a className="btn btn-secondary btn-sm" href={GOOGLE_MAPS_URL} target="_blank" rel="noreferrer">
                  <Navigation size={16} />
                  Directions
                </a>
                <a className="btn btn-secondary btn-sm" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noreferrer">
                  <Star size={16} />
                  Google Reviews
                </a>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Phone size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>Phone</strong>
                  <a href="tel:+917415174819" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>+91 74151 74819</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Mail size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>Email Inquiries</strong>
                  <a href="mailto:techfellow007@gmail.com" style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>techfellow007@gmail.com</a>
                </div>
              </div>
            </div>

            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Clock size={18} color="var(--primary)" />
              Weekly Operating Schedule
            </h4>

            <table className="hours-table">
              <tbody>
                <tr>
                  <td><strong>Monday - Friday</strong></td>
                  <td style={{ textAlign: 'right', color: 'var(--primary)', fontWeight: '600' }}>8:00 AM - 7:00 PM</td>
                </tr>
                <tr>
                  <td><strong>Saturday</strong></td>
                  <td style={{ textAlign: 'right', color: 'var(--primary)', fontWeight: '600' }}>9:00 AM - 4:00 PM</td>
                </tr>
                <tr>
                  <td><strong>Sunday</strong></td>
                  <td style={{ textAlign: 'right', color: 'var(--text-muted)' }}>Emergency Hotline Only</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Contact Message Form */}
          <div style={{ backgroundColor: 'var(--bg-surface)', padding: '2.5rem', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Send Us a Message</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Have a question about treatment or pricing? Fill out the form below and we will get back to you quickly.
            </p>

            {submitted ? (
              <div style={{ padding: '2rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <CheckCircle2 size={40} style={{ margin: '0 auto 1rem auto' }} />
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Message Sent Successfully!</h4>
                <p style={{ fontSize: '0.9rem' }}>Our patient support team will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your Name"
                      className="form-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      required
                      placeholder="Your Phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Message / Inquiry</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="How can we assist your smile today?"
                    className="form-input"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
