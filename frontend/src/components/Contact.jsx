import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { clinicInfo } from '../mockData';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Send message to backend
      const response = await axios.post(`${API}/contacts`, formData);
      
      if (response.data.success) {
        toast({
          title: "Message Sent!",
          description: response.data.message,
        });
        
        setFormData({ name: '', phone: '', message: '' });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Send Failed",
        description: error.response?.data?.detail || "Something went wrong. Please try calling us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-container">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Get In Touch</h2>
          <p className="body-large section-subtitle">
            Visit us, call us, or send a message – we're here to help
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-card">
              <MapPin size={24} />
              <div>
                <h3 className="heading-3">Visit Us</h3>
                <p className="body-small">{clinicInfo.address}</p>
              </div>
            </div>

            <div className="contact-card">
              <Phone size={24} />
              <div>
                <h3 className="heading-3">Call Us</h3>
                <a href={`tel:${clinicInfo.phone}`} className="link-text body-small">
                  {clinicInfo.phone}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <Mail size={24} />
              <div>
                <h3 className="heading-3">Email Us</h3>
                <a href={`mailto:${clinicInfo.email}`} className="link-text body-small">
                  {clinicInfo.email}
                </a>
              </div>
            </div>

            <div className="contact-card">
              <Clock size={24} />
              <div>
                <h3 className="heading-3">Opening Hours</h3>
                <p className="body-small">{clinicInfo.hours.weekdays}</p>
                <p className="body-small">{clinicInfo.hours.saturday}</p>
                <p className="body-small">{clinicInfo.hours.sunday}</p>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="map-container">
              <iframe
                title="Sunverg Smiles Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.5876326987646!2d6.9978!3d4.8994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwNTMnNTcuOCJOIDfCsDAwJzAwLjAiRQ!5e0!3m2!1sen!2sng!4v1234567890"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <h3 className="heading-3" style={{ marginBottom: '1rem' }}>Send Us a Message</h3>
              
              <div className="form-group">
                <label className="form-label">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your name"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+234 xxx xxx xxxx"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="How can we help you?"
                  className="form-input form-textarea"
                  rows="4"
                  required
                />
              </div>

              <button type="submit" className="btn-primary btn-full-width" disabled={isSubmitting}>
                <Send size={18} />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
