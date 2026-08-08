import React, { useState } from 'react';
import { SERVICES_CATEGORIES, SERVICES_DATA } from '../data/servicesData';
import { Sparkles, Sun, Smile, ShieldCheck, Layers, HeartPulse, Heart, Zap, Info, Calendar, ArrowRight, Search } from 'lucide-react';

const ICON_MAP = {
  Sparkles,
  Sun,
  Smile,
  ShieldCheck,
  Layers,
  HeartPulse,
  Heart,
  Zap
};

export default function Services({ onSelectService, onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = SERVICES_DATA.filter(service => {
    const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="services" className="section-padding services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={16} />
            <span>Comprehensive Dental Care</span>
          </div>
          <h2 className="section-title">Our Specialized Dental Services</h2>
          <p className="section-subtitle">
            From routine teeth cleanings to advanced 3D implants and clear aligners, explore our full spectrum of dental treatments.
          </p>

          {/* Search bar */}
          <div style={{ maxWidth: '440px', margin: '2rem auto 0 auto', position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search treatments (e.g. Whitening, Implants, Cleaning)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="form-input"
              style={{ paddingLeft: '2.6rem' }}
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {SERVICES_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`tab-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services Cards Grid */}
        <div className="services-grid">
          {filteredServices.map(service => {
            const IconComponent = ICON_MAP[service.icon] || Sparkles;
            return (
              <div key={service.id} className="service-card">
                {service.popular && <div className="service-popular-badge">Most Popular</div>}
                
                <div className="service-icon-box">
                  <IconComponent size={28} />
                </div>

                <h3>{service.title}</h3>
                <p>{service.shortDesc}</p>

                <div className="service-meta">
                  <span>Duration: <strong>{service.duration}</strong></span>
                  <span className="service-price">{service.priceEstimate}</span>
                </div>

                <div className="service-card-actions">
                  <button
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => onSelectService(service)}
                  >
                    <Info size={16} />
                    View Details
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => onOpenBooking(service.id)}
                  >
                    <Calendar size={16} />
                    Book Service
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredServices.length === 0 && (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
            <p>No dental services matched your search "{searchQuery}".</p>
            <button className="btn btn-secondary btn-sm" style={{ marginTop: '1rem' }} onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}>
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
