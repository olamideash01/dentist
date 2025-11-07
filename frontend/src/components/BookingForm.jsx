import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, User, Phone, Mail } from 'lucide-react';
import { services, appointmentTimeSlots } from '../mockData';
import { useToast } from '../hooks/use-toast';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { format } from 'date-fns';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BookingForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: null,
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateSelect = (selectedDate) => {
    setFormData(prev => ({ ...prev, date: selectedDate }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.service || !formData.date || !formData.time) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Send booking to backend
      const response = await axios.post(`${API}/appointments`, {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        service: formData.service,
        date: format(formData.date, 'PPP'),
        time: formData.time,
        message: formData.message
      });
      
      if (response.data.success) {
        toast({
          title: "Appointment Booked! 🎉",
          description: response.data.message,
        });
        
        // Reset form
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: '',
          date: null,
          time: '',
          message: ''
        });
      }
    } catch (error) {
      console.error('Error booking appointment:', error);
      toast({
        title: "Booking Failed",
        description: error.response?.data?.detail || "Something went wrong. Please try again or call us directly.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="booking" className="section-container section-accent">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Book Your Appointment</h2>
          <p className="body-large section-subtitle">
            Takes just 60 seconds – choose your preferred date and time
          </p>
        </div>

        <div className="booking-form-container">
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <User size={18} />
                  Full Name *
                </label>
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
                <label className="form-label">
                  <Phone size={18} />
                  Phone Number *
                </label>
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
            </div>

            <div className="form-group">
              <label className="form-label">
                <Mail size={18} />
                Email (Optional)
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Service *
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleInputChange}
                className="form-input form-select"
                required
              >
                <option value="">Select a service</option>
                {services.map(service => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">
                  <CalendarIcon size={18} />
                  Preferred Date *
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <button type="button" className="form-input form-button">
                      {formData.date ? format(formData.date, 'PPP') : 'Pick a date'}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="calendar-popover">
                    <Calendar
                      mode="single"
                      selected={formData.date}
                      onSelect={handleDateSelect}
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <Clock size={18} />
                  Preferred Time *
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  className="form-input form-select"
                  required
                >
                  <option value="">Select a time</option>
                  {appointmentTimeSlots.map(slot => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Additional Notes (Optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Any specific concerns or questions?"
                className="form-input form-textarea"
                rows="4"
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary btn-large btn-full-width"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Booking...' : 'Confirm Appointment'}
            </button>

            <p className="caption" style={{ textAlign: 'center', marginTop: '1rem' }}>
              We'll contact you within 24 hours to confirm your appointment
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
