import React from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  MapPin,
  Mail,
  Phone,
  Clock,
  ChevronRight,
  ExternalLink,
  Award,
  Shield,
  Users,
  Ambulance,
  Star
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Decorative floating elements */}
      <div className="floating-heart floating-heart-1">
        <Heart size={24} />
      </div>
      <div className="floating-heart floating-heart-2">
        <Heart size={32} />
      </div>
      <div className="floating-heart floating-heart-3">
        <Heart size={20} />
      </div>

      <div className="footer-container">
        <div className="footer-grid">
          {/* Company Info with enhanced animation */}
          <div className="footer-section fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="footer-logo pulse-animation">
              <div className="logo-icon-wrapper">
                <Heart className="footer-icon" size={40} strokeWidth={1.5} />
              </div>
              <h3>CityCare <span>Hospital</span></h3>
            </div>
            <p className="footer-description slide-in-right">
              Providing trusted healthcare services with compassion and excellence. 
              Your health is our priority.
            </p>
            <div className="footer-social">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-link facebook"
                aria-label="Visit our Facebook page"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-link twitter"
                aria-label="Visit our Twitter page"
              >
                <Twitter size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-link linkedin"
                aria-label="Visit our LinkedIn page"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="social-link instagram"
                aria-label="Visit our Instagram page"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links with staggered animation */}
          <div className="footer-section fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li className="link-item"><Link to="/"><ChevronRight size={16} /> Home</Link></li>
              <li className="link-item"><Link to="/services"><ChevronRight size={16} /> Services</Link></li>
              <li className="link-item"><Link to="/about"><ChevronRight size={16} /> About Us</Link></li>
              <li className="link-item"><Link to="/appointment"><ChevronRight size={16} /> Book Appointment</Link></li>
              <li className="link-item"><Link to="/contact"><ChevronRight size={16} /> Contact</Link></li>
            </ul>
          </div>

          {/* Services with staggered animation */}
          <div className="footer-section fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h4>Our Services</h4>
            <ul className="footer-links">
              <li className="link-item"><Link to="/services"> Emergency Care</Link></li>
              <li className="link-item"><Link to="/services">Cardiology</Link></li>
              <li className="link-item"><Link to="/services"> Neurology</Link></li>
              <li className="link-item"><Link to="/services"> Pediatrics</Link></li>
              <li className="link-item"><Link to="/services"> Orthopedics</Link></li>
            </ul>
          </div>

          {/* Contact Info with enhanced styling */}
          <div className="footer-section fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h4>Contact Us</h4>
            <ul className="footer-contact">
              <li className="contact-item">
                <div className="contact-icon-wrapper">
                  <MapPin size={18} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Address:</span>
                  <span>Vijayawada</span>
                </div>
              </li>
              <li className="contact-item">
                <div className="contact-icon-wrapper">
                  <Mail size={18} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Email:</span>
                  <a href="mailto:info@citycarehospital.com">info@citycarehospital.com</a>
                </div>
              </li>
              <li className="contact-item">
                <div className="contact-icon-wrapper">
                  <Phone size={18} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">Phone:</span>
                  <a href="tel:+15551234567">+91 8500352005</a>
                </div>
              </li>
              <li className="contact-item emergency">
                <div className="contact-icon-wrapper emergency-icon">
                  <Clock size={18} />
                </div>
                <div className="contact-text">
                  <span className="contact-label">24/7 Emergency:</span>
                  <a href="tel:+15559998888" className="emergency-phone">+91 8500352005</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="footer-stats">
          <div className="stat-item">
            <div className="stat-icon">
              <Users size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-value">50+</span>
              <span className="stat-label">Specialists</span>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <Ambulance size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-value">24/7</span>
              <span className="stat-label">Emergency</span>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <Award size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-value">15+</span>
              <span className="stat-label">Years</span>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-icon">
              <Star size={24} />
            </div>
            <div className="stat-content">
              <span className="stat-value">10k+</span>
              <span className="stat-label">Patients</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar with enhanced design */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} CityCare Hospital. All Rights Reserved.
            </p>
            <div className="footer-bottom-links">
              <Link to="/" className="bottom-link">
                Privacy Policy
                <ExternalLink size={14} />
              </Link>
              <Link to="/" className="bottom-link">
                Terms of Service
                <ExternalLink size={14} />
              </Link>
              <Link to="/" className="bottom-link">
                Sitemap
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: linear-gradient(135deg, #0B1120 0%, #1A1F2E 100%);
          color: white;
          padding: 5rem 2rem 0;
          position: relative;
          overflow: hidden;
        }

        /* Floating hearts animation */
        .floating-heart {
          position: absolute;
          color: rgba(255, 255, 255, 0.03);
          pointer-events: none;
          animation: float 6s ease-in-out infinite;
        }

        .floating-heart-1 {
          top: 10%;
          left: 5%;
          animation-delay: 0s;
        }

        .floating-heart-2 {
          bottom: 20%;
          right: 5%;
          animation-delay: 2s;
        }

        .floating-heart-3 {
          top: 40%;
          right: 15%;
          animation-delay: 4s;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        /* Gradient border animation */
        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, 
            transparent, 
            #667eea, 
            #764ba2, 
            #667eea, 
            transparent
          );
          animation: slideGradient 3s linear infinite;
          width: 200%;
        }

        @keyframes slideGradient {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(50%); }
        }

        .footer::after {
          content: '';
          position: absolute;
          bottom: 0;
          right: 0;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          animation: pulseGlow 4s ease-in-out infinite;
        }

        @keyframes pulseGlow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.1); }
        }

        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        .footer-section {
          opacity: 0;
          animation: fadeInUp 0.6s ease forwards;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .logo-icon-wrapper {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 10px;
          border-radius: 12px;
          transform: rotate(-5deg);
          transition: transform 0.3s ease;
        }

        .footer-logo:hover .logo-icon-wrapper {
          transform: rotate(0deg) scale(1.1);
        }

        .footer-icon {
          color: white;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2));
        }

        .footer-logo h3 {
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
          background: linear-gradient(135deg, #fff 0%, #e0e0e0 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-logo h3 span {
          font-weight: 300;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .footer-description {
          color: #94a3b8;
          line-height: 1.8;
          margin-bottom: 2rem;
          font-size: 0.95rem;
          animation: slideInRight 0.6s ease 0.2s both;
        }

        .footer-social {
          display: flex;
          gap: 1rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          color: white;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }

        .social-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .social-link:hover {
          transform: translateY(-5px) rotate(8deg);
        }

        .social-link:hover::before {
          opacity: 1;
        }

        .social-link svg {
          position: relative;
          z-index: 1;
        }

        .footer-section h4 {
          font-size: 1.3rem;
          margin-bottom: 1.5rem;
          position: relative;
          padding-bottom: 0.8rem;
          color: white;
        }

        .footer-section h4::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 50px;
          height: 3px;
          background: linear-gradient(90deg, #667eea, #764ba2);
          border-radius: 2px;
          animation: widthPulse 2s ease-in-out infinite;
        }

        @keyframes widthPulse {
          0%, 100% { width: 50px; }
          50% { width: 80px; }
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .link-item {
          margin-bottom: 1rem;
          transform: translateX(0);
          transition: transform 0.3s ease;
        }

        .link-item a {
          color: #94a3b8;
          text-decoration: none;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .link-item a svg {
          opacity: 0;
          transform: translateX(-10px);
          transition: all 0.3s ease;
        }

        .link-item:hover {
          transform: translateX(5px);
        }

        .link-item:hover a {
          color: white;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .link-item:hover a svg {
          opacity: 1;
          transform: translateX(0);
          color: #667eea;
        }

        .footer-contact {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.2rem;
          color: #94a3b8;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          padding: 0.5rem;
          border-radius: 10px;
        }

        .contact-item:hover {
          background: rgba(255, 255, 255, 0.03);
          transform: translateX(5px);
        }

        .contact-icon-wrapper {
          background: rgba(102, 126, 234, 0.1);
          padding: 8px;
          border-radius: 8px;
          color: #667eea;
          transition: all 0.3s ease;
        }

        .contact-item:hover .contact-icon-wrapper {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          transform: scale(1.1) rotate(5deg);
        }

        .emergency .contact-icon-wrapper {
          background: rgba(236, 72, 153, 0.1);
          color: #ec4899;
        }

        .contact-text {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .contact-label {
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #667eea;
          margin-bottom: 2px;
        }

        .contact-text a {
          color: #94a3b8;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .contact-text a:hover {
          color: white;
        }

        .emergency-phone {
          color: #ec4899 !important;
          font-weight: 600;
        }

        /* Stats Bar */
        .footer-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          padding: 2rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          margin-bottom: 2rem;
        }

        .stat-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.02);
          border-radius: 12px;
          transition: all 0.3s ease;
          animation: fadeInScale 0.6s ease forwards;
          opacity: 0;
        }

        .stat-item:nth-child(1) { animation-delay: 0.1s; }
        .stat-item:nth-child(2) { animation-delay: 0.2s; }
        .stat-item:nth-child(3) { animation-delay: 0.3s; }
        .stat-item:nth-child(4) { animation-delay: 0.4s; }

        .stat-item:hover {
          background: rgba(102, 126, 234, 0.1);
          transform: translateY(-5px);
        }

        .stat-icon {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .stat-item:hover .stat-icon {
          transform: rotate(360deg);
        }

        .stat-content {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
          line-height: 1.2;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .footer-bottom {
          padding: 2rem 0;
        }

        .footer-bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .copyright {
          color: #94a3b8;
          font-size: 0.9rem;
          margin: 0;
          animation: fadeIn 1s ease;
        }

        .footer-bottom-links {
          display: flex;
          gap: 2rem;
        }

        .bottom-link {
          color: #94a3b8;
          text-decoration: none;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.3rem 0.8rem;
          border-radius: 20px;
        }

        .bottom-link:hover {
          color: white;
          background: rgba(102, 126, 234, 0.1);
          transform: translateY(-2px);
        }

        .bottom-link svg {
          opacity: 0;
          transform: translateX(-5px);
          transition: all 0.3s ease;
        }

        .bottom-link:hover svg {
          opacity: 1;
          transform: translateX(0);
        }

        /* Animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .pulse-animation {
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }

        /* Responsive Design */
        @media screen and (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 2rem;
          }

          .footer-stats {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media screen and (max-width: 768px) {
          .footer {
            padding: 3rem 1.5rem 0;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .footer-section {
            text-align: center;
          }

          .footer-logo {
            justify-content: center;
          }

          .footer-section h4::after {
            left: 50%;
            transform: translateX(-50%);
          }

          .footer-social {
            justify-content: center;
          }

          .footer-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .stat-item {
            flex-direction: column;
            text-align: center;
          }

          .footer-bottom-content {
            flex-direction: column;
            text-align: center;
          }

          .footer-bottom-links {
            flex-direction: column;
            gap: 1rem;
            align-items: center;
          }

          .contact-item {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }

          .contact-text {
            align-items: center;
          }
        }

        @media screen and (max-width: 480px) {
          .footer-stats {
            grid-template-columns: 1fr;
          }

          .footer-bottom-links {
            width: 100%;
          }

          .bottom-link {
            justify-content: center;
            width: 100%;
          }
        }

        /* Smooth scrolling for anchor links */
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </footer>
  );
}

// Add missing icon imports
const Brain = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9.5 2L9 4M14.5 2L15 4M12 22v-4M7 7c0-1.5 1.5-3 3.5-3s3.5 1.5 3.5 3M7 7v4c0 2.5 1.5 4 3.5 4s3.5-1.5 3.5-4V7M7 7H4M17 7h3M4 11h3M17 11h3M4 15h2M18 15h2M9 19h6" />
  </svg>
);

const Bone = (props) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17 10c.7-.7 1.7-1 2.8-1 2.2 0 4 1.8 4 4s-1.8 4-4 4c-1.1 0-2.1-.3-2.8-1M7 10c-.7-.7-1.7-1-2.8-1-2.2 0-4 1.8-4 4s1.8 4 4 4c1.1 0 2.1-.3 2.8-1M12 4v16" />
  </svg>
);

export default Footer;