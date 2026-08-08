import React, { useState } from 'react';
import { Calculator, ShieldCheck, IndianRupee, CheckCircle2, Calendar } from 'lucide-react';
import { SERVICES_DATA } from '../data/servicesData';

export default function InsuranceEstimator({ onOpenBooking }) {
  const [selectedServiceId, setSelectedServiceId] = useState(SERVICES_DATA[0].id);
  const [discountType, setDiscountType] = useState('family');
  const [hasEMI, setHasEMI] = useState(true);

  const selectedService = SERVICES_DATA.find(s => s.id === selectedServiceId) || SERVICES_DATA[0];

  // Base price extraction (takes upper bound of estimate e.g. "₹5,000 - ₹8,000" -> 8000)
  const priceNumbers = selectedService.priceEstimate.match(/\d+/g);
  const baseCost = priceNumbers && priceNumbers.length > 0 ? parseInt(priceNumbers[priceNumbers.length - 1], 10) : 1500;

  const discountRates = {
    family: { name: 'Family Package (3+ Members)', discount: 0.20, label: '20% Family Discount' },
    senior: { name: 'Senior Citizen Discount', discount: 0.15, label: '15% Senior Discount' },
    student: { name: 'Student Discount', discount: 0.10, label: '10% Student Discount' },
    membership: { name: 'Jenny Care Membership Plan', discount: 0.25, label: '25% Membership Savings' },
    self: { name: 'Walk-in / No Discount', discount: 0.00, label: 'Standard Pricing' }
  };

  const selectedDiscount = discountRates[discountType];
  const discountAmount = Math.round(baseCost * selectedDiscount.discount);
  const finalCost = Math.max(0, baseCost - discountAmount);
  const monthlyEMI = Math.round(finalCost / 6); // 6-month EMI simulation

  return (
    <section id="estimator" className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Calculator size={16} />
            <span>Transparent Pricing</span>
          </div>
          <h2 className="section-title">Treatment Cost Calculator</h2>
          <p className="section-subtitle">
            Estimate your treatment cost with our instant calculator. Avail family, senior citizen, and membership discounts.
          </p>
        </div>

        <div className="estimator-grid">
          <div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Select Procedure & Discount</h3>
            
            <div className="form-group">
              <label className="form-label">1. Choose Dental Procedure</label>
              <select
                className="form-select"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
              >
                {SERVICES_DATA.map(srv => (
                  <option key={srv.id} value={srv.id}>
                    {srv.title} ({srv.priceEstimate})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">2. Select Discount / Savings Plan</label>
              <select
                className="form-select"
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value)}
              >
                <option value="family">Family Package - 3+ Members (20% Off)</option>
                <option value="senior">Senior Citizen Discount (15% Off)</option>
                <option value="student">Student Discount (10% Off)</option>
                <option value="membership">Jenny Care Membership Plan (25% Off)</option>
                <option value="self">Walk-in / No Discount (Standard Price)</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginTop: '1rem' }}>
              <input
                type="checkbox"
                id="emi-check"
                checked={hasEMI}
                onChange={(e) => setHasEMI(e.target.checked)}
                style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
              />
              <label htmlFor="emi-check" style={{ fontSize: '0.9rem', cursor: 'pointer' }}>
                Split into easy monthly EMI (0% Interest for 6 months)
              </label>
            </div>
          </div>

          <div className="result-box">
            <div style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              Estimated Treatment Cost
            </div>
            
            <div className="cost-display">
              ₹{finalCost.toLocaleString('en-IN')}
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Original Price: <s>₹{baseCost.toLocaleString('en-IN')}</s> | Savings: <strong style={{ color: 'var(--primary)' }}>-₹{discountAmount.toLocaleString('en-IN')} ({selectedDiscount.label})</strong>
            </p>

            <div style={{ padding: '0.85rem', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-sm)', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
              Or pay as low as <strong style={{ color: 'var(--primary)', fontSize: '1rem' }}>₹{monthlyEMI.toLocaleString('en-IN')}/mo</strong> with 0% interest 6-month EMI.
            </div>

            <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={() => onOpenBooking(selectedServiceId)}>
              <Calendar size={18} />
              Book Procedure Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
