import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EmergencyBanner from './components/EmergencyBanner';
import Features from './components/Features';
import Services from './components/Services';
import ServiceModal from './components/ServiceModal';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import Doctors from './components/Doctors';
import Testimonials from './components/Testimonials';
import SmileQuiz from './components/SmileQuiz';
import InsuranceEstimator from './components/InsuranceEstimator';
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

  // Scroll-reveal observer: adds 'visible' class to elements with 'reveal' class
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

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
      <div className="reveal">
        <Features />
      </div>

      {/* Services Catalog */}
      <div className="reveal">
        <Services
          onSelectService={(srv) => setSelectedServiceModal(srv)}
          onOpenBooking={handleOpenBooking}
        />
      </div>

      {/* Service Details Modal */}
      <ServiceModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        onOpenBooking={handleOpenBooking}
      />

      {/* Meet Our Doctors */}
      <div className="reveal">
        <Doctors onOpenBooking={handleOpenBooking} />
      </div>

      {/* Smile Transformation Before & After Slider */}
      <div className="reveal">
        <BeforeAfterSlider />
      </div>

      {/* Patient Testimonials */}
      <div className="reveal">
        <Testimonials />
      </div>

      {/* Dental Health & Smile Quiz */}
      <div className="reveal">
        <SmileQuiz onOpenBooking={handleOpenBooking} />
      </div>

      {/* Insurance Cost Estimator */}
      <div className="reveal">
        <InsuranceEstimator />
      </div>

      {/* FAQ Accordion */}
      <div className="reveal">
        <FAQ />
      </div>

      {/* Hours, Real-time Open Status, Directions & Contact */}
      <div className="reveal">
        <ContactSection />
      </div>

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
