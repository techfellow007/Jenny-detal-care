import React from 'react';
import { X, CheckCircle2, Clock, DollarSign, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';

export default function ServiceModal({ service, onClose, onOpenBooking }) {
  if (!service) return null;

  return (
    <div className="modal-overlay open" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary)', fontWeight: '700', fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          <ShieldCheck size={18} />
          <span>Detailed Clinical Overview</span>
        </div>

        <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{service.title}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '1.5rem', lineHeight: '1.6' }}>
          {service.fullDesc}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', padding: '1.25rem', backgroundColor: 'var(--bg-alt)', borderRadius: 'var(--radius-md)', marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Clock size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated Duration</div>
              <strong style={{ fontSize: '0.95rem' }}>{service.duration}</strong>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <DollarSign size={20} color="var(--primary)" />
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated Investment</div>
              <strong style={{ fontSize: '0.95rem', color: 'var(--primary)' }}>{service.priceEstimate}</strong>
            </div>
          </div>
        </div>

        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Key Treatment Highlights</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '2rem' }}>
          {service.highlights.map((highlight, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
              <CheckCircle2 size={16} color="var(--primary)" />
              <span>{highlight}</span>
            </div>
          ))}
        </div>

        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>Step-by-Step Procedure Workflow</h4>
        <ol style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '2.5rem', color: 'var(--text-muted)', fontSize: '0.925rem' }}>
          {service.steps.map((step, idx) => (
            <li key={idx} style={{ lineHeight: '1.5' }}>
              <strong style={{ color: 'var(--text-main)' }}>{step}</strong>
            </li>
          ))}
        </ol>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Close Window
          </button>
          <button
            className="btn btn-primary"
            onClick={() => {
              onClose();
              onOpenBooking(service.id);
            }}
          >
            <Calendar size={18} />
            Book {service.title}
          </button>
        </div>
      </div>
    </div>
  );
}
