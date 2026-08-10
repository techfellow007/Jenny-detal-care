import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { Star, MessageSquarePlus, CheckCircle2, User, Send } from 'lucide-react';

export default function Testimonials() {
  const [reviews, setReviews] = useState(TESTIMONIALS_DATA);
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    treatment: 'Teeth Cleaning & Scaling',
    rating: 5,
    comment: ''
  });
  const [toastMsg, setToastMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const reviewObj = {
      id: Date.now(),
      name: newReview.name,
      treatment: newReview.treatment,
      doctor: 'Dr. Jenny Wilson',
      rating: parseInt(newReview.rating, 10),
      date: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      comment: newReview.comment
    };

    setReviews([reviewObj, ...reviews]);
    setNewReview({ name: '', treatment: 'Teeth Cleaning & Scaling', rating: 5, comment: '' });
    setShowForm(false);
    setToastMsg('Thank you! Your patient review has been posted successfully.');
    setTimeout(() => setToastMsg(''), 4000);
  };

  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Star size={16} />
            <span>Verified Patient Feedback</span>
          </div>
          <h2 className="section-title">What Our Patients Say</h2>
          <p className="section-subtitle">
            Real stories from real patients who trusted Jenny Dental Care for their smile transformations.
          </p>

          <button
            className="btn btn-secondary btn-sm"
            style={{ marginTop: '1rem' }}
            onClick={() => setShowForm(!showForm)}
          >
            <MessageSquarePlus size={16} />
            {showForm ? 'Close Review Form' : 'Write a Patient Review'}
          </button>
        </div>

        {toastMsg && (
          <div style={{ maxWidth: '600px', margin: '0 auto 2rem auto', padding: '1rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)', borderRadius: 'var(--radius-md)', textAlign: 'center', fontWeight: '600' }}>
            <CheckCircle2 size={18} style={{ display: 'inline', marginRight: '6px' }} />
            {toastMsg}
          </div>
        )}

        {/* Form Modal / Collapsible */}
        {showForm && (
          <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto 3rem auto', padding: '2rem', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.25rem' }}>Share Your Clinic Experience</h3>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Sarah Jenkins"
                className="form-input"
                value={newReview.name}
                onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Treatment Received</label>
              <input
                type="text"
                required
                placeholder="e.g. Whitening, Dental Implants, Hygiene"
                className="form-input"
                value={newReview.treatment}
                onChange={(e) => setNewReview({ ...newReview, treatment: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Rating (1 to 5 Stars)</label>
              <select
                className="form-select"
                value={newReview.rating}
                onChange={(e) => setNewReview({ ...newReview, rating: e.target.value })}
              >
                <option value="5">5 Stars - Outstanding Experience</option>
                <option value="4">4 Stars - Very Good</option>
                <option value="3">3 Stars - Satisfactory</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Your Experience Details</label>
              <textarea
                required
                rows={3}
                placeholder="How was your visit with Dr. Jenny and the team?"
                className="form-input"
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <Send size={16} />
              Submit Review
            </button>
          </form>
        )}

        <div className="testimonials-grid">
          {reviews.map(item => (
            <div key={item.id} className="testimonial-card">
              <div>
                <div className="testimonial-header">
                  <img src={item.avatar} alt={item.name} className="testimonial-avatar" />
                  <div>
                    <h4 style={{ fontSize: '1.05rem' }}>{item.name}</h4>
                    {item.title && (
                      <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                        {item.title}
                      </span>
                    )}
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600' }}>
                      {item.treatment}
                    </span>
                  </div>
                </div>

                <div className="rating-stars">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#F59E0B" color="#F59E0B" />
                  ))}
                </div>

                <p style={{ color: 'var(--text-muted)', fontSize: '0.925rem', lineHeight: '1.6', marginBottom: '1rem' }}>
                  "{item.comment}"
                </p>
              </div>

              <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', textAlign: 'right' }}>
                {item.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
