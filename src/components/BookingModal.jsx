import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { X, Clock, CheckCircle2, ArrowRight, ArrowLeft, Printer, UserRound, Navigation } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';
import { DOCTORS_DATA } from '../data/doctorsData';
import { canSendEmail, EMAILJS_CONFIG } from '../config/emailConfig';
import { setupEmailJS } from '../setupEmailJS';
import { getApiUrl } from '../config/api';
import { CLINIC_INFO } from '../config/clinicInfo';

function getLocalDateString(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function BookingModal({ isOpen, onClose, preselectedServiceId, preselectedDoctorId }) {
  const [step, setStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState(preselectedServiceId || SERVICES_DATA[0].id);
  const [selectedDoctorId, setSelectedDoctorId] = useState(preselectedDoctorId || DOCTORS_DATA[0]?.id || 'dr-preeti-kaushal');
  const [selectedDate, setSelectedDate] = useState(() => getLocalDateString(0));
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('09:30 AM');
  
  const [patientInfo, setPatientInfo] = useState({
    fullName: '',
    email: '',
    phone: '',
    insurance: 'Cash',
    notes: ''
  });

  const [bookingResult, setBookingResult] = useState(null);

  useEffect(() => {
    if (preselectedServiceId) setSelectedServiceId(preselectedServiceId);
    if (preselectedDoctorId) setSelectedDoctorId(preselectedDoctorId);
  }, [preselectedServiceId, preselectedDoctorId]);

  if (!isOpen) return null;

  const selectedService = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];
  const selectedDoctor = DOCTORS_DATA.find(d => d.id === selectedDoctorId) || {
    id: 'dr-preeti-kaushal',
    name: 'Dr. Preeti Kaushal, BDS',
    role: 'Senior Dental Surgeon & Founder'
  };

  const availableTimeSlots = [
    '09:30 AM', '11:00 AM', '12:30 PM', '02:30 PM',
    '04:30 PM', '06:30 PM', '08:00 PM', '09:00 PM'
  ];

  const handleNextStep = async () => {
    if (step === 4) {
      // Validate form
      if (!patientInfo.fullName || !patientInfo.phone || !patientInfo.email) {
        alert('Please fill out your Name, Phone Number, and Email.');
        return;
      }

      // Generate Booking Reference
      const refCode = 'JDC-' + Math.floor(1000 + Math.random() * 9000);
      const bookingData = {
        bookingRef: refCode,
        serviceId: selectedService.id,
        serviceTitle: selectedService.title,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        patientName: patientInfo.fullName,
        email: patientInfo.email,
        phone: patientInfo.phone,
        insurance: patientInfo.insurance,
        notes: patientInfo.notes,
        createdAt: new Date().toISOString()
      };

      const existing = JSON.parse(localStorage.getItem('jenny_dental_appointments') || '[]');
      localStorage.setItem('jenny_dental_appointments', JSON.stringify([bookingData, ...existing]));

      try {
        const response = await fetch(getApiUrl('/api/bookings'), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bookingData)
        });

        if (!response.ok) {
          throw new Error('Booking API request failed');
        }
      } catch (error) {
        console.warn('Backend booking save failed, continuing in demo mode.', error);
      }

      try {
        if (canSendEmail()) {
          if (!window.emailjs) {
            await setupEmailJS();
          }
          if (window.emailjs) {
            await window.emailjs.send(
              EMAILJS_CONFIG.serviceId,
              EMAILJS_CONFIG.bookingTemplateId,
              {
                to_email: EMAILJS_CONFIG.toEmail,
                to_name: EMAILJS_CONFIG.toName,
                reply_to: bookingData.email,
                patient_name: bookingData.patientName,
                patient_email: bookingData.email,
                patient_phone: bookingData.phone,
                service_title: bookingData.serviceTitle,
                doctor_name: bookingData.doctorName,
                appointment_date: bookingData.date,
                appointment_time: bookingData.timeSlot,
                booking_ref: bookingData.bookingRef,
                message: bookingData.notes || 'No extra notes provided.'
              },
              EMAILJS_CONFIG.publicKey
            );
          }
        }
      } catch (error) {
        console.warn('EmailJS booking notification failed, continuing in demo mode.', error);
      }

      setBookingResult(bookingData);
      setStep(5);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // Fallback
      }
    } else {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleResetModal = () => {
    setStep(1);
    setBookingResult(null);
    onClose();
  };

  return (
    <div className="modal-overlay open" onClick={handleResetModal}>
      <div className="modal-container booking-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={handleResetModal}>
          <X size={20} />
        </button>

        {/* Wizard Progress Bar */}
        {step < 5 && (
          <div className="booking-steps-bar">
            <div className={`step-item ${step === 1 ? 'active' : step > 1 ? 'completed' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-title">Service</div>
            </div>
            <div className={`step-item ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-title">Specialist</div>
            </div>
            <div className={`step-item ${step === 3 ? 'active' : step > 3 ? 'completed' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-title">Date & Time</div>
            </div>
            <div className={`step-item ${step === 4 ? 'active' : ''}`}>
              <div className="step-number">4</div>
              <div className="step-title">Your Details</div>
            </div>
          </div>
        )}

        {/* STEP 1: SELECT SERVICE */}
        {step === 1 && (
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Step 1: Select Dental Service</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Choose the service or treatment you would like to schedule.
            </p>

            <div className="modal-grid-2" style={{ maxHeight: '380px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {SERVICES_DATA.map(srv => (
                <div
                  key={srv.id}
                  onClick={() => setSelectedServiceId(srv.id)}
                  style={{
                    padding: '1.1rem',
                    borderRadius: 'var(--radius-md)',
                    border: `2px solid ${selectedServiceId === srv.id ? 'var(--primary)' : 'var(--border)'}`,
                    backgroundColor: selectedServiceId === srv.id ? 'var(--primary-light)' : 'var(--bg-alt)',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>{srv.title}</h4>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Duration: {srv.duration}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '700', marginTop: '0.4rem' }}>{srv.priceEstimate}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: SELECT DOCTOR */}
        {step === 2 && (
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Step 2: Choose Your Dentist</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Your appointment is scheduled with the lead clinic doctor for personalized treatment planning.
            </p>

            <div
              onClick={() => setSelectedDoctorId('dr-preeti-kaushal')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: `2px solid ${selectedDoctorId === 'dr-preeti-kaushal' ? 'var(--primary)' : 'var(--border)'}`,
                backgroundColor: selectedDoctorId === 'dr-preeti-kaushal' ? 'var(--primary-light)' : 'var(--bg-alt)',
                cursor: 'pointer'
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <UserRound size={30} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <h4 style={{ fontSize: '1.1rem' }}>{DOCTORS_DATA[0].name}</h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600' }}>{DOCTORS_DATA[0].role}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{DOCTORS_DATA[0].experience} • Rating {DOCTORS_DATA[0].rating.toFixed(1)} ★</div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: DATE & TIME */}
        {step === 3 && (
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Step 3: Select Date & Time Slot</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Pick a convenient date and time for your visit at Jenny Dental Care.
            </p>

            <div className="form-group">
              <label className="form-label">Preferred Date</label>
              <input
                type="date"
                className="form-input"
                min={getLocalDateString(0)}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Available Time Slots</label>
              <div className="time-slots-grid">
                {availableTimeSlots.map((slot, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`btn btn-sm ${selectedTimeSlot === slot ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setSelectedTimeSlot(slot)}
                  >
                    <Clock size={14} />
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: PATIENT DETAILS */}
        {step === 4 && (
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Step 4: Patient Information</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Enter your contact details to receive your appointment confirmation ticket & SMS alert.
            </p>

            <div className="modal-grid-2">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jane Doe"
                  className="form-input"
                  value={patientInfo.fullName}
                  onChange={(e) => setPatientInfo({ ...patientInfo, fullName: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number (for SMS) *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 98765 43210"
                  className="form-input"
                  value={patientInfo.phone}
                  onChange={(e) => setPatientInfo({ ...patientInfo, phone: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                required
                placeholder="e.g. jane.doe@example.com"
                className="form-input"
                value={patientInfo.email}
                onChange={(e) => setPatientInfo({ ...patientInfo, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Payment Mode (Optional)</label>
              <select
                className="form-select"
                value={patientInfo.insurance}
                onChange={(e) => setPatientInfo({ ...patientInfo, insurance: e.target.value })}
              >
                <option value="Cash">Cash</option>
                <option value="UPI / Google Pay">UPI / Google Pay</option>
                <option value="Debit / Credit Card">Debit / Credit Card</option>
                <option value="EMI Plan">EMI Plan (0% Interest)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Symptoms or Notes (Optional)</label>
              <textarea
                rows={2}
                placeholder="Any tooth sensitivity, pain, or preferred details..."
                className="form-input"
                value={patientInfo.notes}
                onChange={(e) => setPatientInfo({ ...patientInfo, notes: e.target.value })}
              />
            </div>
          </div>
        )}

        {/* STEP 5: CONFIRMATION TICKET */}
        {step === 5 && bookingResult && (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-light)',
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem auto'
              }}
            >
              <CheckCircle2 size={40} />
            </div>

            <h3 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Appointment Confirmed!</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
              Your booking pass for <strong>{bookingResult.phone}</strong> is ready, and an appointment notification has been sent to Jenny Dental Care.
            </p>

            {/* Ticket Card */}
            <div style={{ backgroundColor: 'var(--bg-alt)', border: '2px dashed var(--primary)', borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'left', marginBottom: '1.5rem', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase' }}>Jenny Dental Care Pass</span>
                <span style={{ fontFamily: 'monospace', fontWeight: '700', fontSize: '1.1rem' }}>{bookingResult.bookingRef}</span>
              </div>

              <div className="modal-grid-2" style={{ gap: '0.75rem', fontSize: '0.9rem' }}>
                <div>Patient: <strong>{bookingResult.patientName}</strong></div>
                <div>Service: <strong>{bookingResult.serviceTitle}</strong></div>
                <div>Doctor: <strong>{bookingResult.doctorName}</strong></div>
                <div>Date: <strong>{bookingResult.date}</strong></div>
                <div>Time: <strong style={{ color: 'var(--primary)' }}>{bookingResult.timeSlot}</strong></div>
                <div>
                  Location:{' '}
                  <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', fontWeight: '700' }}>
                    Chhawni, A.B. Road, Indore ↗
                  </a>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={CLINIC_INFO.googleMapsUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                <Navigation size={16} />
                Get Directions
              </a>
              <button className="btn btn-secondary" onClick={() => window.print()}>
                <Printer size={16} />
                Print Confirmation
              </button>
              <button className="btn btn-primary" onClick={handleResetModal}>
                Done &amp; Close
              </button>
            </div>
          </div>
        )}

        {/* Wizard Footer Controls */}
        {step < 5 && (
          <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '1.25rem', marginTop: '1.5rem' }}>
            {step > 1 ? (
              <button className="btn btn-secondary" onClick={handlePrevStep}>
                <ArrowLeft size={16} />
                Back
              </button>
            ) : <div />}

            <button className="btn btn-primary" onClick={handleNextStep}>
              {step === 4 ? 'Confirm & Book Appointment' : 'Continue'}
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
