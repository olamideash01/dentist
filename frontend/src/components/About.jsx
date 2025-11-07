import React from 'react';
import { Heart, Award, Users } from 'lucide-react';
import { clinicInfo, teamMembers } from '../mockData';

const About = () => {
  return (
    <section id="about" className="section-container section-bg">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">About Sunverg Smiles</h2>
          <p className="body-large section-subtitle">
            Your neighborhood dental clinic with modern tools and a caring touch
          </p>
        </div>

        <div className="about-grid">
          <div className="about-content">
            <div className="about-image-container">
              <img 
                src="https://images.unsplash.com/photo-1642844819197-5f5f21b89ff8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZW50YWwlMjBjbGluaWMlMjBpbnRlcmlvcnxlbnwwfHx8fDE3NjI1MTgxNjJ8MA&ixlib=rb-4.1.0&q=85"
                alt="Modern dental clinic interior"
                className="about-image"
              />
            </div>
            
            <div className="about-text">
              <p className="body-medium">
                At Sunverg Smiles Dental Care, we believe everyone deserves a healthy, confident smile. Located in the heart of Choba, Port Harcourt, we provide modern dental care with a personal touch.
              </p>
              <p className="body-medium">
                Our mission is simple: deliver caring, accessible, and professional dental services that make you want to smile even more. From routine checkups to cosmetic treatments, we're here for you and your family.
              </p>
            </div>
          </div>

          <div className="about-values">
            <div className="value-card">
              <Heart size={28} />
              <h3 className="heading-3">Patient-Focused Care</h3>
              <p className="body-small">Your comfort and health are our top priorities. We take time to listen and explain every step.</p>
            </div>
            <div className="value-card">
              <Award size={28} />
              <h3 className="heading-3">Modern Equipment</h3>
              <p className="body-small">State-of-the-art technology ensures precise, comfortable, and efficient treatments.</p>
            </div>
            <div className="value-card">
              <Users size={28} />
              <h3 className="heading-3">Experienced Team</h3>
              <p className="body-small">Our skilled dentists bring years of expertise and genuine care to every appointment.</p>
            </div>
          </div>

          <div className="team-section">
            <h3 className="heading-3 team-title">Meet Our Team</h3>
            <div className="team-grid">
              <div className="team-image-wrapper">
                <img 
                  src="https://images.pexels.com/photos/5355851/pexels-photo-5355851.jpeg"
                  alt="Dental team"
                  className="team-image"
                />
              </div>
              <div className="team-info">
                {teamMembers.map((member) => (
                  <div key={member.id} className="team-member">
                    <h4 className="body-large" style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{member.name}</h4>
                    <p className="body-small" style={{ color: 'var(--accent-text)', marginBottom: '0.5rem' }}>{member.role}</p>
                    <p className="body-small">{member.bio}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
