import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../config/clinicInfo';

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="floating-actions" aria-label="Quick clinic actions">
      <a
        href={CLINIC_INFO.googleMapsUrl}
        target="_blank"
        rel="noreferrer"
        className="floating-action-btn floating-maps"
        title="Directions on Google Maps"
        aria-label="Directions on Google Maps"
      >
        <Navigation size={18} />
        <span className="floating-label">Directions</span>
      </a>

      <a
        href={CLINIC_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="floating-action-btn floating-whatsapp"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={18} />
        <span className="floating-label">WhatsApp</span>
      </a>

      <a
        href={CLINIC_INFO.phoneHref}
        className="floating-action-btn floating-call"
        title={`Call ${CLINIC_INFO.phoneDisplay}`}
        aria-label={`Call ${CLINIC_INFO.phoneDisplay}`}
      >
        <Phone size={18} />
        <span className="floating-label">Call</span>
      </a>

      <button
        type="button"
        className="floating-action-btn floating-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Back to top"
        aria-label="Back to top"
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
