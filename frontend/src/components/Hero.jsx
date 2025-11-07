import React from 'react';
import { Calendar, Shield, Clock } from 'lucide-react';
import { clinicInfo } from '../mockData';

const Hero = () => {
  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-badge">
          {clinicInfo.emergencyText}
        </div>
        
        <h1 className="hero-title">
          Your Trusted Partner for<br />
          <span className="hero-title-accent">Healthy, Beautiful Smiles</span>
        </h1>
        
        <p className="hero-subtitle">
          Modern dental care in the heart of Port Harcourt. Professional, caring, and accessible treatments for the whole family.
        </p>

        <div className="hero-cta">
          <button onClick={scrollToBooking} className="btn-primary btn-large">
            <Calendar size={20} />
            Book Your Appointment – 60 Seconds!
          </button>
          <a href={`tel:${clinicInfo.phone}`} className="btn-secondary btn-large">
            Call Us Now
          </a>
        </div>

        <div className="hero-features">
          <div className="hero-feature-item">
            <Shield size={24} />
            <span>Safe & Hygienic</span>
          </div>
          <div className="hero-feature-item">
            <Clock size={24} />
            <span>Same-Day Appointments</span>
          </div>
          <div className="hero-feature-item">
            <Calendar size={24} />
            <span>Book Online 24/7</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
