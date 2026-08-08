import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EmergencyBanner from './components/EmergencyBanner';
import Features from './components/Features';
import Services from './components/Services';
import ServiceModal from './components/ServiceModal';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import SmileQuiz from './components/SmileQuiz';
import AppointmentTracker from './components/AppointmentTracker';
import BookingModal from './components/BookingModal';
import FAQ from './components/FAQ';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('jenny_dental_theme') || 'light';
  });

  const [selectedServiceModal, setSelectedServiceModal] = useState(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState(null);
  const [bookingDoctorId, setBookingDoctorId] = useState(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('jenny_dental_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenBooking = (serviceId = null, doctorId = null) => {
    setBookingServiceId(serviceId);
    setBookingDoctorId(doctorId);
    setIsBookingOpen(true);
  };

  const handleStartQuiz = () => {
    const quizElem = document.getElementById('quiz');
    if (quizElem) {
      quizElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      {/* Header & Top Bar */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenBooking={handleOpenBooking}
        onOpenTracker={() => setIsTrackerOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onOpenBooking={handleOpenBooking}
        onStartQuiz={handleStartQuiz}
      />

      {/* Emergency Hotline Alert Bar */}
      <EmergencyBanner onOpenBooking={handleOpenBooking} />

      {/* Clinic Features */}
      <Features />

      {/* Services Catalog */}
      <Services
        onSelectService={(srv) => setSelectedServiceModal(srv)}
        onOpenBooking={handleOpenBooking}
      />

      {/* Service Details Modal */}
      <ServiceModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        onOpenBooking={handleOpenBooking}
      />

      {/* Smile Transformation Before & After Slider */}
      <BeforeAfterSlider />

      {/* Dental Health & Smile Quiz */}
      <SmileQuiz onOpenBooking={handleOpenBooking} />

      {/* FAQ Accordion */}
      <FAQ />

      {/* Hours, Real-time Open Status, Directions & Contact */}
      <ContactSection />

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Appointment Tracker / Patient Portal Modal */}
      <AppointmentTracker
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
      />

      {/* Multi-step Appointment Booking Wizard Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedServiceId={bookingServiceId}
        preselectedDoctorId={bookingDoctorId}
      />
    </div>
  );
}
