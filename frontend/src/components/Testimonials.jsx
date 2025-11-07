import React from 'react';
import { Star, MapPin, Calendar } from 'lucide-react';
import { testimonials } from '../mockData';

const Testimonials = () => {
  return (
    <section id="testimonials" className="section-container">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">What Our Patients Say</h2>
          <p className="body-large section-subtitle">
            Real experiences from real people in Port Harcourt
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="product-card testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="var(--accent-primary)" stroke="var(--accent-primary)" />
                ))}
              </div>
              <p className="body-medium testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <div>
                  <p className="body-small" style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{testimonial.name}</p>
                  <div className="testimonial-meta">
                    <MapPin size={14} />
                    <span className="caption">{testimonial.location}</span>
                    <span className="caption" style={{ margin: '0 0.5rem' }}>•</span>
                    <Calendar size={14} />
                    <span className="caption">{testimonial.date}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
