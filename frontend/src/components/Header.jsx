import React, { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { clinicInfo } from '../mockData';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="nav-header">
      <div className="nav-logo">
        <span className="logo-text">{clinicInfo.name}</span>
      </div>

      {/* Desktop Navigation */}
      <nav className="nav-links-desktop">
        <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
        <button onClick={() => scrollToSection('services')} className="nav-link">Services</button>
        <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
        <button onClick={() => scrollToSection('testimonials')} className="nav-link">Reviews</button>
        <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
      </nav>

      <div className="nav-actions-desktop">
        <a href={`tel:${clinicInfo.phone}`} className="btn-secondary btn-small">
          <Phone size={16} />
          <span>Call Now</span>
        </a>
        <button onClick={() => scrollToSection('booking')} className="btn-primary btn-small">
          Book Appointment
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button className="mobile-menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="mobile-nav">
          <button onClick={() => scrollToSection('home')} className="nav-link">Home</button>
          <button onClick={() => scrollToSection('services')} className="nav-link">Services</button>
          <button onClick={() => scrollToSection('about')} className="nav-link">About</button>
          <button onClick={() => scrollToSection('testimonials')} className="nav-link">Reviews</button>
          <button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button>
          <a href={`tel:${clinicInfo.phone}`} className="btn-secondary" style={{ marginTop: '1rem' }}>
            <Phone size={16} />
            <span>Call Now</span>
          </a>
          <button onClick={() => scrollToSection('booking')} className="btn-primary" style={{ marginTop: '0.5rem' }}>
            Book Appointment
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
