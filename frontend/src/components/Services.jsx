import React from 'react';
import { Sparkles, Smile, Star, Clock } from 'lucide-react';
import { services } from '../mockData';

const iconMap = {
  Sparkles: Sparkles,
  Smile: Smile,
  Star: Star
};

const Services = () => {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="section-container">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Our Services</h2>
          <p className="body-large section-subtitle">
            Comprehensive dental care tailored to your needs
          </p>
        </div>

        <div className="ai-grid">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div key={service.id} className="product-card service-card">
                <div className="service-icon">
                  <IconComponent size={32} />
                </div>
                <h3 className="product-card-title">{service.title}</h3>
                <p className="product-card-description">{service.description}</p>
                <div className="service-meta">
                  <Clock size={16} />
                  <span className="caption">{service.duration}</span>
                </div>
                <button onClick={scrollToBooking} className="btn-secondary btn-full-width">
                  Book This Service
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
