import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { clinicInfo } from '../mockData';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3 className="footer-title">{clinicInfo.name}</h3>
            <p className="body-small" style={{ marginBottom: '1rem' }}>
              Your trusted partner for healthy, beautiful smiles in Port Harcourt.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Quick Links</h4>
            <ul className="footer-links">
              <li><button onClick={() => scrollToSection('home')} className="footer-link">Home</button></li>
              <li><button onClick={() => scrollToSection('services')} className="footer-link">Services</button></li>
              <li><button onClick={() => scrollToSection('about')} className="footer-link">About Us</button></li>
              <li><button onClick={() => scrollToSection('testimonials')} className="footer-link">Reviews</button></li>
              <li><button onClick={() => scrollToSection('booking')} className="footer-link">Book Appointment</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Services</h4>
            <ul className="footer-links">
              <li><span className="footer-link">Teeth Cleaning & Checkups</span></li>
              <li><span className="footer-link">Scaling and Polishing</span></li>
              <li><span className="footer-link">Teeth Whitening</span></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-subtitle">Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={16} />
                <span className="body-small">{clinicInfo.address}</span>
              </li>
              <li>
                <Phone size={16} />
                <a href={`tel:${clinicInfo.phone}`} className="body-small">{clinicInfo.phone}</a>
              </li>
              <li>
                <Mail size={16} />
                <a href={`mailto:${clinicInfo.email}`} className="body-small">{clinicInfo.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="caption">
            © {currentYear} {clinicInfo.name}. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <span className="caption footer-link">Privacy Policy</span>
            <span className="caption" style={{ margin: '0 0.5rem' }}>•</span>
            <span className="caption footer-link">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
