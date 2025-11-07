// Mock data for Sunverg Smiles Dental Care

export const clinicInfo = {
  name: "Sunverg Smiles Dental Care",
  tagline: "Your Trusted Partner for Healthy, Beautiful Smiles",
  phone: "+234 915 984 2598",
  email: "Ugbomasomtochukwu@gmail.com",
  address: "Everyday Complex, Home Services, Choba, Port Harcourt, Rivers State, Nigeria",
  hours: {
    weekdays: "Monday - Friday: 8:00 AM - 6:00 PM",
    saturday: "Saturday: 9:00 AM - 2:00 PM",
    sunday: "Sunday: Closed"
  },
  emergencyText: "Walk-ins welcome • Emergency dental care available"
};

export const services = [
  {
    id: 1,
    title: "Teeth Cleaning & Checkups",
    description: "Regular cleanings and comprehensive oral health examinations to prevent problems before they start. Keep your smile healthy and bright.",
    icon: "Sparkles",
    duration: "30-45 mins"
  },
  {
    id: 2,
    title: "Scaling and Polishing",
    description: "Deep cleaning to remove plaque and tartar buildup, followed by polishing for a smooth, fresh-feeling smile.",
    icon: "Smile",
    duration: "45-60 mins"
  },
  {
    id: 3,
    title: "Teeth Whitening",
    description: "Professional whitening treatments that safely brighten your smile by several shades. Get the confident smile you deserve.",
    icon: "Star",
    duration: "60-90 mins"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Amaka Okonkwo",
    location: "Port Harcourt",
    rating: 5,
    text: "Sunverg Smiles changed my life! The teeth whitening was painless and the results were amazing. Dr. and the team are so friendly and professional.",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Chidi Nwosu",
    location: "Choba",
    rating: 5,
    text: "I was nervous about my first dental visit in years, but the staff made me feel so comfortable. The cleaning was thorough and my teeth have never felt better!",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Grace Eze",
    location: "Port Harcourt",
    rating: 5,
    text: "Best dental clinic in Port Harcourt! Modern equipment, clean facility, and they really care about their patients. The online booking made scheduling so easy.",
    date: "3 weeks ago"
  }
];

export const teamMembers = [
  {
    id: 1,
    name: "Dr. Sarah Adebayo",
    role: "Lead Dentist",
    bio: "10+ years of experience in cosmetic and general dentistry"
  },
  {
    id: 2,
    name: "Dr. Emmanuel Okoro",
    role: "General Dentist",
    bio: "Specialist in preventive care and patient comfort"
  }
];

export const appointmentTimeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM"
];

// Mock booking storage
export const saveBooking = (bookingData) => {
  const bookings = JSON.parse(localStorage.getItem('dentalBookings') || '[]');
  const newBooking = {
    ...bookingData,
    id: Date.now(),
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  bookings.push(newBooking);
  localStorage.setItem('dentalBookings', JSON.stringify(bookings));
  return newBooking;
};

export const getBookings = () => {
  return JSON.parse(localStorage.getItem('dentalBookings') || '[]');
};
