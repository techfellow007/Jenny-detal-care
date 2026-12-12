import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { CLINIC_INFO } from '../config/clinicInfo';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: `What should I expect during my first visit to ${CLINIC_INFO.name}?`,
      a: `Your first visit includes a comprehensive oral examination, low-radiation digital diagnostics, gum health screening, and a gentle assessment. ${CLINIC_INFO.leadDoctor} will explain all findings transparently and tailor a comfortable care plan to your goals.`
    },
    {
      q: 'What payment options and treatment plans do you accept?',
      a: 'We keep dental care simple and accessible. We accept Cash, UPI / Google Pay, Debit & Credit Cards, and offer 0% Interest EMI plans on major treatments like dental implants and clear aligners—with clear cost estimates shared upfront.'
    },
    {
      q: 'Are root canals and implant procedures painless?',
      a: 'Yes. We use gentle localized anesthesia techniques, modern rotary endodontic tools, and anxiety-free patient care protocols so the vast majority of patients feel little to no discomfort during procedures.'
    },
    {
      q: 'How does the same-day emergency dental service work?',
      a: `We reserve priority emergency slots every day. If you have severe tooth pain, swelling, or a broken tooth, call our clinic helpline at ${CLINIC_INFO.phoneDisplay} or message us on WhatsApp for priority same-day attention.`
    },
    {
      q: 'How long do teeth whitening and porcelain veneer results last?',
      a: 'Professional laser whitening results typically last 12–24 months depending on dietary habits (tea, coffee, etc.). Custom porcelain veneers are stain-resistant and typically last 15+ years with good oral hygiene and regular check-ups.'
    }
  ];

  return (
    <section id="faq" className="section-padding" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <HelpCircle size={16} />
            <span>Got Questions?</span>
          </div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Find quick answers to common questions about dental visits, payment options, pain relief, and cosmetic treatments.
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
                  gap: '1rem',
                  textAlign: 'left',
                  fontWeight: '700',
                  fontSize: '1.05rem',
                  color: 'var(--text-main)'
                }}
              >
                <span>{item.q}</span>
                {openIdx === idx ? <ChevronUp size={20} color="var(--primary)" style={{ flexShrink: 0 }} /> : <ChevronDown size={20} color="var(--text-muted)" style={{ flexShrink: 0 }} />}
              </button>

              {openIdx === idx && (
                <div style={{ padding: '1rem 1.5rem 1.5rem 1.5rem', color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', borderTop: '1px solid var(--border)' }}>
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
