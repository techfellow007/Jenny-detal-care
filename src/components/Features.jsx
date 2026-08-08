import React from 'react';
import { Cpu, HeartHandshake, CreditCard, Sparkles, UserCheck, ShieldCheck } from 'lucide-react';

export default function Features() {
  const featuresList = [
    {
      icon: Cpu,
      title: "Advanced 3D CBCT Imaging",
      description: "Ultra-precise 3D digital scans for implants and aligners with 90% lower radiation than traditional X-rays."
    },
    {
      icon: HeartHandshake,
      title: "Anxiety-Free Gentle Care",
      description: "Warm blankets, soothing music, nitrous oxide options, and gentle techniques tailored for nervous patients."
    },
    {
      icon: CreditCard,
      title: "Clear Treatment Planning",
      description: "Honest guidance, transparent consultations, and personalized treatment plans designed around your smile goals."
    },
    {
      icon: UserCheck,
      title: "Board-Certified Specialists",
      description: "Our experienced team brings over 45 combined years of expertise in implantology, orthodontics, and cosmetic dentistry."
    }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <ShieldCheck size={16} />
            <span>The Jenny Dental Distinction</span>
          </div>
          <h2 className="section-title">Why Patients Trust Us With Their Smiles</h2>
          <p className="section-subtitle">
            We blend modern dental technology with genuine human warmth so every visit feels effortless.
          </p>
        </div>

        <div className="services-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
          {featuresList.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div key={index} className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                <div
                  className="service-icon-box"
                  style={{ margin: '0 auto 1.5rem auto' }}
                >
                  <Icon size={28} />
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>{feat.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem' }}>{feat.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
