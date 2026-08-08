import React, { useState, useRef } from 'react';
import { Sparkles, MoveHorizontal, CheckCircle2 } from 'lucide-react';

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState('whitening');
  const containerRef = useRef(null);

  const transformations = {
    whitening: {
      title: "Philips Zoom Laser Whitening",
      subtitle: "8 Shades Brighter in 60 Minutes",
      beforeImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop",
      afterImg: "/smile_transformation.png",
      details: "Enamel-safe laser gel removing deep espresso & wine stains in a single visit."
    },
    veneers: {
      title: "Custom Porcelain Veneers",
      subtitle: "Complete Symmetry & Chip Correction",
      beforeImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop",
      afterImg: "/smile_transformation.png",
      details: "Ultra-thin hand-crafted ceramic shells fixing gaps and asymmetrical enamel."
    },
    invisalign: {
      title: "Invisalign® Clear Aligners",
      subtitle: "10 Months Arch Straightening",
      beforeImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop",
      afterImg: "/smile_transformation.png",
      details: "Virtually invisible removable aligners fixing crowding without traditional metal braces."
    }
  };

  const activeData = transformations[activeTab];

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e) => {
    if (isDragging) handleMove(e.clientX);
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) handleMove(e.touches[0].clientX);
  };

  return (
    <section id="transformations" className="section-padding before-after-section" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={16} />
            <span>Proven Real Results</span>
          </div>
          <h2 className="section-title">Smile Transformation Showcase</h2>
          <p className="section-subtitle">
            Drag the interactive slider left and right to see the dramatic difference our cosmetic and restorative dental treatments achieve.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="category-tabs" style={{ marginBottom: '2rem' }}>
          <button
            className={`tab-btn ${activeTab === 'whitening' ? 'active' : ''}`}
            onClick={() => setActiveTab('whitening')}
          >
            Laser Whitening
          </button>
          <button
            className={`tab-btn ${activeTab === 'veneers' ? 'active' : ''}`}
            onClick={() => setActiveTab('veneers')}
          >
            Porcelain Veneers
          </button>
          <button
            className={`tab-btn ${activeTab === 'invisalign' ? 'active' : ''}`}
            onClick={() => setActiveTab('invisalign')}
          >
            Invisalign® Aligners
          </button>
        </div>

        {/* Interactive Comparison Wrapper */}
        <div className="slider-wrapper">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.4rem' }}>{activeData.title}</h3>
            <p style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.95rem' }}>{activeData.subtitle}</p>
          </div>

          <div
            ref={containerRef}
            className="ba-container"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
          >
            {/* Before Image (Background) */}
            <img src={activeData.beforeImg} alt="Before Treatment" className="ba-image" />

            {/* After Image (Clipped Foreground) */}
            <div className="ba-image-after" style={{ width: `${sliderPosition}%` }}>
              <img src={activeData.afterImg} alt="After Treatment" />
            </div>

            {/* Drag Handle Divider */}
            <div className="ba-divider" style={{ left: `${sliderPosition}%` }}>
              <div className="ba-handle">
                <MoveHorizontal size={20} />
              </div>
            </div>

            {/* Labels */}
            <div className="ba-badge ba-badge-before">BEFORE</div>
            <div className="ba-badge ba-badge-after">AFTER</div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <CheckCircle2 size={16} color="var(--primary)" style={{ display: 'inline', marginRight: '6px' }} />
            {activeData.details}
          </div>
        </div>
      </div>
    </section>
  );
}
