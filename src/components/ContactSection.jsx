import React, { useState } from 'react';
import { getClinicStatus } from '../utils/timeUtils';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Navigation,
  Star,
  Copy,
  Check,
  MessageCircle,
  ExternalLink
} from 'lucide-react';
import { canSendEmail, EMAILJS_CONFIG } from '../config/emailConfig';
import { setupEmailJS } from '../setupEmailJS';
import { getApiUrl } from '../config/api';
import { CLINIC_INFO } from '../config/clinicInfo';

export default function ContactSection() {
  const clinicStatus = getClinicStatus();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${CLINIC_INFO.name}, ${CLINIC_INFO.addressFull}`);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const messageRecord = {
      id: Date.now(),
      patientName: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject: formData.subject || 'General enquiry',
      message: formData.message,
      doctorName: CLINIC_INFO.leadDoctor,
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
      if (canSendEmail()) {
        if (!window.emailjs) {
          await setupEmailJS();
        }
        if (window.emailjs) {
          await window.emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.enquiryTemplateId,
            {
              to_email: EMAILJS_CONFIG.toEmail,
              to_name: EMAILJS_CONFIG.toName,
              reply_to: messageRecord.email,
              patient_name: messageRecord.patientName,
              patient_email: messageRecord.email,
              patient_phone: messageRecord.phone,
              subject: messageRecord.subject,
              enquiry_subject: messageRecord.subject,
              message: messageRecord.message,
              enquiry_message: messageRecord.message,
              doctor_name: messageRecord.doctorName
            },
            EMAILJS_CONFIG.publicKey
          );
        }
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
          <h2 className="section-title">Hours &amp; Location</h2>
          <p className="section-subtitle">
            Conveniently located on A.B. Road, Chhawni, Indore. Easy access and nearby parking available.
          </p>
        </div>

        <div className="contact-grid">
          {/* Clinic Details & Operating Hours */}
          <div className="contact-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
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
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div className="contact-icon-badge">
                  <MapPin size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: '0.95rem' }}>Address</strong>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="copy-address-btn"
                      aria-label="Copy clinic address"
                    >
                      {copiedAddress ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedAddress ? 'Copied!' : 'Copy Address'}</span>
                    </button>
                  </div>
                  <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noreferrer" className="contact-link-muted">
                    {CLINIC_INFO.addressFull}
                  </a>
                </div>
              </div>

              <div className="clinic-actions" aria-label="Google business and contact links">
                <a className="btn btn-primary btn-sm" href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noreferrer">
                  <Navigation size={16} />
                  Get Directions
                </a>
                <a className="btn btn-secondary btn-sm" href={CLINIC_INFO.whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
                <a className="btn btn-secondary btn-sm" href={CLINIC_INFO.googleReviewsUrl} target="_blank" rel="noreferrer">
                  <Star size={16} />
                  Google Reviews
                </a>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div className="contact-icon-badge">
                  <Phone size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>Phone &amp; Emergency Triage</strong>
                  <a href={CLINIC_INFO.phoneHref} className="contact-link-muted">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div className="contact-icon-badge">
                  <Mail size={20} />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>Email Inquiries</strong>
                  <a href={CLINIC_INFO.emailHref} className="contact-link-muted">
                    {CLINIC_INFO.email}
                  </a>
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
                  <td style={{ textAlign: 'right', color: 'var(--primary)', fontWeight: '600' }}>{CLINIC_INFO.hours.daily}</td>
                </tr>
                <tr>
                  <td><strong>Saturday</strong></td>
                  <td style={{ textAlign: 'right', color: 'var(--primary)', fontWeight: '600' }}>{CLINIC_INFO.hours.daily}</td>
                </tr>
                <tr>
                  <td><strong>Sunday</strong></td>
                  <td style={{ textAlign: 'right', color: 'var(--primary)', fontWeight: '600' }}>{CLINIC_INFO.hours.daily}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Contact Message Form */}
          <div className="contact-card">
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Send Us a Message</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Have a question about treatment, timings, or pricing? Fill out the form below and we will get back to you quickly.
            </p>

            {submitted ? (
              <div style={{ padding: '2rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                <CheckCircle2 size={40} style={{ margin: '0 auto 1rem auto' }} />
                <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Message Sent Successfully!</h4>
                <p style={{ fontSize: '0.9rem' }}>Our patient support team will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row-2">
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
                      placeholder="+91 98765 43210"
                      className="form-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row-2">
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
                    <label className="form-label">Inquiry Topic</label>
                    <select
                      className="form-select"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    >
                      <option value="">General Enquiry</option>
                      <option value="Appointment & Consultation">Appointment &amp; Consultation</option>
                      <option value="Pricing & Treatment Plan">Pricing &amp; Treatment Plan</option>
                      <option value="Emergency Dental Care">Emergency Dental Care</option>
                      <option value="Cosmetic & Aligners">Cosmetic &amp; Clear Aligners</option>
                    </select>
                  </div>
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

        {/* Embedded Interactive Google Map */}
        <div className="map-card">
          <div className="map-card-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div className="contact-icon-badge" style={{ width: '36px', height: '36px' }}>
                <MapPin size={18} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.1rem' }}>Find Us on Google Maps</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Opp. Govindram Seksariya Girls Hostel, Parsi Mohalla, Chhawni, Indore
                </p>
              </div>
            </div>
            <a
              href={CLINIC_INFO.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <ExternalLink size={15} />
              Open in Google Maps
            </a>
          </div>

          <div className="map-embed-wrapper">
            <iframe
              title="Jenny Dental Care Indore Location on Google Maps"
              src={CLINIC_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
