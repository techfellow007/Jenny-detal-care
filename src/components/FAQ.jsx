import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "What should I expect during my first visit to Jenny Dental Care?",
      a: "Your first visit includes a comprehensive oral examination, low-radiation digital 3D X-rays, periodontal gum screening, and a gentle ultrasonic cleaning. Dr. Jenny or your specialist will discuss all findings transparently and tailor a care plan to your goals."
    },
    {
      q: "Do you accept major dental insurance plans?",
      a: "Yes! We are in-network with most major PPO providers including Delta Dental, Cigna, MetLife, Aetna, Humana, and Guardian. We directly file claims on your behalf to maximize your benefits. For uninsured patients, we offer our In-House Dental Savings Plan with 20% discounts."
    },
    {
      q: "Are root canals and implant procedures painless?",
      a: "Absolutely. We utilize advanced localized anesthesia techniques, computer-assisted delivery systems, and optional nitrous oxide sedation. The majority of our patients report feeling zero discomfort during their procedures."
    },
    {
      q: "How does the same-day emergency dental service work?",
      a: "We reserve priority emergency slots every single day. If you have severe pain, a broken tooth, or dental trauma, call our emergency line at (555) 345-6789. You will be seen by a doctor on the same day for immediate pain relief."
    },
    {
      q: "How long do teeth whitening and porcelain veneer results last?",
      a: "Our Philips Zoom laser whitening results last 12-24 months depending on dietary habits (coffee, tea, wine). Custom porcelain veneers are stain-resistant and typically last 15-20+ years with proper oral hygiene and regular checkups."
    }
  ];

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <HelpCircle size={16} />
            <span>Got Questions?</span>
          </div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Find quick answers to common questions about dental visits, insurance, pain relief, and cosmetic treatments.
          </p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((item, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                overflow: 'hidden',
                transition: 'all 0.2s ease'
              }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                style={{
                  width: '100%',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  textAlign: 'left',
                  fontWeight: '700',
                  fontSize: '1.05rem',
                  color: 'var(--text-main)'
                }}
              >
                <span>{item.q}</span>
                {openIdx === idx ? <ChevronUp size={20} color="var(--primary)" /> : <ChevronDown size={20} color="var(--text-muted)" />}
              </button>

              {openIdx === idx && (
                <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
