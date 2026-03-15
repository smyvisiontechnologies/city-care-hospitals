import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  User,
  MessageSquare,
  PhoneCall,
  Ambulance,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Map,
  Navigation,
  Bus,
  Building2,
  Heart,
  Stethoscope,
  Brain,
  Bone,
  Baby,
  Venus,
  Microscope,
  AlertCircle,
  CheckCircle,
  XCircle,
  Loader2,
  ChevronRight,
  PhoneIncoming,
  Clock3,
  Calendar,
  Star,
  Shield,
  Truck,
  Home,
  ShoppingBag,
  Landmark,
  Users,
  PhoneForwarded,
  PhoneMissed,
  MailOpen,
  Clock4,
  Ambulance as AmbulanceIcon,
  HeartPulse
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      setFormStatus({
        submitted: true,
        success: false,
        message: "Please fill in all fields"
      });
      return false;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setFormStatus({
        submitted: true,
        success: false,
        message: "Please enter a valid 10-digit phone number"
      });
      return false;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setFormStatus({
        submitted: true,
        success: false,
        message: "Please enter a valid email address"
      });
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Format the message for WhatsApp
    const whatsappMessage = 
      `*New Contact Form Submission*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Message:* ${formData.message}`;

    // WhatsApp API URL
    const whatsappUrl = `https://wa.me/918500352005?text=${whatsappMessage}`;

    // Open WhatsApp with the pre-filled message
    window.open(whatsappUrl, '_blank');

    // Show success message
    setFormStatus({
      submitted: true,
      success: true,
      message: "Redirecting to WhatsApp..."
    });

    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
    
    // Clear status message after delay
    setTimeout(() => {
      setFormStatus({
        submitted: false,
        success: false,
        message: ""
      });
      setIsSubmitting(false);
    }, 3000);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Visit Us",
      details: ["Benz Circle", "Vijayawada - 520010", "Andhra Pradesh"]
    },
    {
      icon: Phone,
      title: "Call Us",
      details: ["Emergency: +91 9876543210", "Appointments: +91 9876543211", "Ambulance: +91 9876543212"]
    },
    {
      icon: Mail,
      title: "Email Us",
      details: ["support@citycarehospital.com", "appointments@citycarehospital.com", "emergency@citycarehospital.com"]
    },
    {
      icon: Clock,
      title: "Working Hours",
      details: ["Emergency: 24/7", "OPD: 9:00 AM - 8:00 PM", "Visiting Hours: 4:00 PM - 6:00 PM"]
    }
  ];

  const departments = [
    { name: "Cardiology", phone: "0866-1234567", email: "cardio@citycarehospital.com", icon: HeartPulse },
    { name: "Neurology", phone: "0866-1234568", email: "neuro@citycarehospital.com", icon: Brain },
    { name: "Orthopedics", phone: "0866-1234569", email: "ortho@citycarehospital.com", icon: Bone },
    { name: "Pediatrics", phone: "0866-1234570", email: "pedia@citycarehospital.com", icon: Baby },
    { name: "Gynecology", phone: "0866-1234571", email: "gyno@citycarehospital.com", icon: Venus },
    { name: "Radiology", phone: "0866-1234572", email: "radio@citycarehospital.com", icon: Microscope }
  ];

  // Social media links with actual icons
  const socialLinks = [
    { name: "Facebook", icon: Facebook, url: "https://facebook.com/citycarehospital", color: "#1877f2" },
    { name: "Twitter", icon: Twitter, url: "https://twitter.com/citycarehospital", color: "#1da1f2" },
    { name: "Instagram", icon: Instagram, url: "https://instagram.com/citycarehospital", color: "#e4405f" },
    { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/company/citycarehospital", color: "#0077b5" },
    { name: "YouTube", icon: Youtube, url: "https://youtube.com/citycarehospital", color: "#ff0000" }
  ];

  const landmarks = [
    { name: "PVP Mall", icon: ShoppingBag },
    { name: "Lepakshi Handicrafts", icon: Building2 },
    { name: "Hotel Fortune Murali Park", icon: Home },
    { name: "Axis Bank", icon: Landmark },
    { name: "More Supermarket", icon: ShoppingBag }
  ];

  const locationDetails = [
    { icon: MapPin, title: "Benz Circle", description: "Opposite Benz Circle Signal, Vijayawada - 520010" },
    { icon: Navigation, title: "How to Reach", description: "5 min from Vijayawada Railway Station | 20 min from Airport" },
    { icon: Bus, title: "Bus Routes", description: "All city buses stop at Benz Circle (Routes: 1, 2, 3, 5, 7, 10)" }
  ];

  return (
    <section id="contact" className="contact-section">
      {/* Decorative Elements */}
      <div className="contact-decoration"></div>
      <div className="contact-decoration-2"></div>

      <div className="contact-container">
        {/* Header */}
        <div className="contact-header">
          <div className="section-badge">
            <Phone className="badge-icon" size={20} />
            <span>Get in Touch</span>
          </div>
          <h2 className="section-title">
            <span className="title-highlight">Contact</span> Us
          </h2>
          <p className="section-subtitle">
            We're here to help 24/7. Reach out to us anytime for appointments, emergencies, or inquiries.
          </p>
        </div>

        {/* Contact Info Grid */}
        <div className="info-grid">
          {contactInfo.map((info, index) => {
            const IconComponent = info.icon;
            return (
              <div key={index} className="info-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <IconComponent className="info-icon" size={40} />
                <h3>{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i}>{detail}</p>
                ))}
              </div>
            );
          })}
        </div>

        {/* Map and Form Section */}
        <div className="map-form-grid">
          {/* Google Map - Vijayawada Benz Circle */}
          <div className="map-container fade-in-left">
            <h3 className="map-title">Find Us at Benz Circle</h3>
            <div className="map-wrapper">
              <iframe
                title="CityCare Hospital Location - Benz Circle Vijayawada"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.590912214521!2d80.6462!3d16.5062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35f4b8b8b8b8b8%3A0x8b8b8b8b8b8b8b8b!2sBenz%20Circle%2C%20Vijayawada%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="google-map"
              ></iframe>
            </div>
            
            {/* Location Details */}
            <div className="location-details">
              {locationDetails.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="location-item">
                    <IconComponent className="location-icon" size={24} />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Nearby Landmarks */}
            <div className="landmarks">
              <h4>Nearby Landmarks:</h4>
              <div className="landmark-tags">
                {landmarks.map((landmark, index) => {
                  const IconComponent = landmark.icon;
                  return (
                    <span key={index} className="landmark-tag">
                      <IconComponent size={14} />
                      {landmark.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="form-container fade-in-right">
            <h3 className="form-title">Send us a Message</h3>
            <p className="form-subtitle">We'll get back to you within 24 hours</p>
            
            {formStatus.submitted && (
              <div className={`form-message ${formStatus.success ? 'success' : 'error'}`}>
                {formStatus.success ? (
                  <CheckCircle className="message-icon" size={20} />
                ) : (
                  <XCircle className="message-icon" size={20} />
                )}
                {formStatus.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>
                  <User className="label-icon" size={18} />
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="form-control"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label>
                  <Mail className="label-icon" size={18} />
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="form-control"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label>
                  <Phone className="label-icon" size={18} />
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  className="form-control"
                  inputMode="numeric"
                  maxLength="10"
                  disabled={isSubmitting}
                />
              </div>

              <div className="form-group">
                <label>
                  <MessageSquare className="label-icon" size={18} />
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  rows="4"
                  className="form-control"
                  disabled={isSubmitting}
                ></textarea>
              </div>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="loading-spinner" size={20} />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="btn-arrow" size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Department Contacts */}
        <div className="departments-section">
          <h3 className="departments-title">Direct Department Contacts</h3>
          <div className="departments-grid">
            {departments.map((dept, index) => {
              const IconComponent = dept.icon;
              return (
                <div key={index} className="department-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <IconComponent className="dept-icon" size={32} />
                  <h4>{dept.name}</h4>
                  <p className="dept-phone">
                    <Phone size={14} /> {dept.phone}
                  </p>
                  <p className="dept-email">
                    <Mail size={14} /> {dept.email}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Emergency Notice */}
        <div className="emergency-notice">
          <div className="emergency-icon">
            <AmbulanceIcon size={48} />
          </div>
          <div className="emergency-content">
            <h3>24/7 Emergency Services</h3>
            <p>For immediate medical assistance, call our emergency helpline</p>
            <a href="tel:+919876543210" className="emergency-phone">
              <PhoneCall className="phone-icon" size={24} />
              +91 9876543210
            </a>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="social-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                  style={{ '--social-color': social.color }}
                >
                  <IconComponent className="social-icon" size={24} />
                  <span className="social-name">{social.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          padding: 6rem 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Decorative Elements */
        .contact-decoration {
          position: absolute;
          top: -10%;
          right: -5%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(102, 126, 234, 0.05) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .contact-decoration-2 {
          position: absolute;
          bottom: -10%;
          left: -5%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(118, 75, 162, 0.05) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* Header Styles */
        .contact-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 0.6rem 1.8rem;
          border-radius: 50px;
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
          animation: fadeInDown 0.8s ease;
        }

        .badge-icon {
          color: white;
        }

        .section-title {
          font-size: clamp(2rem, 5vw, 3rem);
          color: #2d3748;
          margin-bottom: 1rem;
          font-weight: 700;
          animation: fadeInUp 0.8s ease 0.2s both;
        }

        .title-highlight {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-subtitle {
          font-size: clamp(1rem, 2.5vw, 1.2rem);
          color: #4a5568;
          max-width: 600px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease 0.4s both;
        }

        /* Info Grid */
        .info-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .info-card {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.15);
        }

        .info-icon {
          color: #667eea;
          margin-bottom: 1rem;
          display: block;
          margin-left: auto;
          margin-right: auto;
        }

        .info-card h3 {
          color: #2d3748;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .info-card p {
          color: #4a5568;
          line-height: 1.6;
          font-size: 0.95rem;
          margin: 0.5rem 0;
        }

        /* Map and Form Grid */
        .map-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-bottom: 4rem;
        }

        /* Map Container */
        .map-container {
          background: white;
          padding: 2rem;
          border-radius: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .map-title {
          color: #2d3748;
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .map-wrapper {
          width: 100%;
          height: 300px;
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 1.5rem;
        }

        .google-map {
          width: 100%;
          height: 100%;
          transition: transform 0.3s ease;
        }

        .google-map:hover {
          transform: scale(1.02);
        }

        /* Location Details */
        .location-details {
          margin: 1.5rem 0;
        }

        .location-item {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
          padding: 0.8rem;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border-radius: 12px;
          transition: transform 0.3s ease;
        }

        .location-item:hover {
          transform: translateX(5px);
        }

        .location-icon {
          color: #667eea;
          min-width: 24px;
        }

        .location-item strong {
          color: #2d3748;
          display: block;
          margin-bottom: 0.2rem;
        }

        .location-item p {
          color: #4a5568;
          font-size: 0.9rem;
        }

        /* Landmarks */
        .landmarks {
          margin-top: 1.5rem;
        }

        .landmarks h4 {
          color: #2d3748;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .landmark-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .landmark-tag {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 0.4rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .landmark-tag:hover {
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }

        /* Form Container */
        .form-container {
          background: white;
          padding: 2rem;
          border-radius: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .form-title {
          color: #2d3748;
          margin-bottom: 0.5rem;
          font-size: 1.5rem;
        }

        .form-subtitle {
          color: #718096;
          margin-bottom: 2rem;
        }

        .form-message {
          padding: 1rem;
          border-radius: 12px;
          margin-bottom: 1.5rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .form-message.success {
          background: #c6f6d5;
          color: #22543d;
          border-left: 4px solid #48bb78;
        }

        .form-message.error {
          background: #fed7d7;
          color: #742a2a;
          border-left: 4px solid #f56565;
        }

        .message-icon {
          flex-shrink: 0;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          width: 100%;
        }

        .form-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.5rem;
          color: #4a5568;
          font-weight: 500;
          font-size: clamp(0.9rem, 2vw, 1rem);
        }

        .label-icon {
          color: #667eea;
        }

        .form-control {
          width: 100%;
          padding: 0.8rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: 1rem;
          transition: all 0.3s ease;
          box-sizing: border-box;
        }

        .form-control:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
        }

        .form-control:disabled {
          background: #f7fafc;
          cursor: not-allowed;
        }

        .form-control::placeholder {
          color: #a0aec0;
        }

        textarea.form-control {
          resize: vertical;
          min-height: 100px;
        }

        .submit-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 1rem;
          border-radius: 12px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-arrow {
          transition: transform 0.3s ease;
        }

        .submit-btn:hover:not(:disabled) .btn-arrow {
          transform: translateX(5px);
        }

        .loading-spinner {
          animation: spin 1s linear infinite;
        }

        /* Departments Section */
        .departments-section {
          margin: 4rem 0;
        }

        .departments-title {
          text-align: center;
          font-size: 2rem;
          color: #2d3748;
          margin-bottom: 2rem;
        }

        .departments-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }

        .department-card {
          background: white;
          padding: 1.5rem;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          border: 1px solid rgba(102, 126, 234, 0.1);
          text-align: center;
        }

        .department-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.15);
        }

        .dept-icon {
          color: #667eea;
          margin-bottom: 1rem;
        }

        .department-card h4 {
          color: #2d3748;
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }

        .dept-phone, .dept-email {
          color: #4a5568;
          font-size: 0.95rem;
          margin: 0.5rem 0;
          word-break: break-word;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.3rem;
        }

        /* Emergency Notice */
        .emergency-notice {
          background: linear-gradient(135deg, #feb2b2 0%, #fc8181 100%);
          padding: 2rem;
          border-radius: 30px;
          display: flex;
          align-items: center;
          gap: 2rem;
          margin: 4rem 0;
          color: white;
        }

        .emergency-icon {
          background: rgba(255, 255, 255, 0.2);
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .emergency-content h3 {
          font-size: 1.8rem;
          margin-bottom: 0.5rem;
        }

        .emergency-content p {
          font-size: 1.1rem;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        .emergency-phone {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          color: #742a2a;
          padding: 0.8rem 2rem;
          border-radius: 50px;
          font-size: 1.2rem;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .emergency-phone:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        }

        .phone-icon {
          color: #742a2a;
        }

        /* Social Section */
        .social-section {
          text-align: center;
          margin-top: 4rem;
        }

        .social-section h3 {
          color: #2d3748;
          margin-bottom: 2rem;
          font-size: 1.5rem;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .social-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          color: #4a5568;
          transition: all 0.3s ease;
        }

        .social-link:hover {
          transform: translateY(-5px);
        }

        .social-icon {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.3s ease;
          color: #4a5568;
        }

        .social-link:hover .social-icon {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }

        .social-name {
          font-size: 0.9rem;
          font-weight: 500;
        }

        /* Animations */
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .fade-in-left {
          animation: fadeInLeft 0.8s ease;
        }

        .fade-in-right {
          animation: fadeInRight 0.8s ease;
        }

        .fade-in-up {
          animation: fadeInUp 0.6s ease forwards;
          opacity: 0;
        }

        /* Responsive Design */
        @media screen and (max-width: 1024px) {
          .info-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .departments-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media screen and (max-width: 768px) {
          .contact-section {
            padding: 4rem 1.5rem;
          }

          .map-form-grid {
            grid-template-columns: 1fr;
          }

          .emergency-notice {
            flex-direction: column;
            text-align: center;
            padding: 2rem 1rem;
          }

          .emergency-icon {
            width: 80px;
            height: 80px;
          }

          .emergency-content h3 {
            font-size: 1.5rem;
          }

          .emergency-phone {
            display: block;
            margin: 0.5rem 0;
            text-align: center;
          }

          .social-links {
            gap: 1rem;
          }
        }

        @media screen and (max-width: 480px) {
          .contact-section {
            padding: 3rem 1rem;
          }

          .info-grid {
            grid-template-columns: 1fr;
          }

          .departments-grid {
            grid-template-columns: 1fr;
          }

          .map-container,
          .form-container {
            padding: 1.5rem;
          }

          .map-wrapper {
            height: 250px;
          }

          .location-item {
            flex-direction: column;
            text-align: center;
            align-items: center;
          }

          .landmark-tags {
            justify-content: center;
          }

          .emergency-icon {
            width: 60px;
            height: 60px;
          }

          .emergency-phone {
            font-size: 1rem;
            padding: 0.6rem 1.5rem;
          }

          .social-icon {
            width: 50px;
            height: 50px;
          }

          .social-name {
            font-size: 0.8rem;
          }

          .form-control {
            font-size: 16px;
          }
        }

        /* Touch device optimizations */
        @media (hover: none) and (pointer: coarse) {
          .info-card:hover,
          .department-card:hover,
          .social-link:hover,
          .submit-btn:hover,
          .emergency-phone:hover {
            transform: none;
          }

          .form-control {
            font-size: 16px;
          }
        }

        /* Landscape mode */
        @media screen and (max-height: 600px) and (orientation: landscape) {
          .contact-section {
            padding: 2rem 1rem;
          }

          .map-wrapper {
            height: 200px;
          }

          .info-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}

export default Contact;