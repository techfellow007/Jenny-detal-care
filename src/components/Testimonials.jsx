import React from 'react';
import { ExternalLink, Star } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Star size={16} />
            <span>Patient Feedback</span>
          </div>
          <h2 className="section-title">Reviews on Google</h2>
          <p className="section-subtitle">
            Read the latest patient feedback for Jenny Dental Care on Google.
          </p>

          <a
            className="btn btn-primary btn-sm"
            style={{ marginTop: '1rem' }}
            href="https://www.google.com/search?q=jenny+dental+care+INDORE&rlz=1C1GCEA_enIN1169IN1169&oq=Jenny+dental&gs_lcrp=EgZjaHJvbWUqCAgBEEUYJxg7MgYIABBFGDkyCAgBEEUYJxg7MggIAhBFGCcYOzIHCAMQABiABDIKCAQQABgKGBYYHjIGCAUQRRg8MgYIBhBFGDwyBggHEEUYPdIBCDYyMzdqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3962fd00799e1a79:0xda42b43cf3523006,1,,,"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={16} />
            Read Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
