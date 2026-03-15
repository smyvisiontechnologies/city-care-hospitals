import React, { useState } from "react";
import {
  Home,
  Activity,
  Users,
  Calendar,
  Mail,
  Menu,
  X,
  Hospital,
  Stethoscope,
  HeartPulse,
  Phone,
  Clock,
  Ambulance,
  Pill,
  Syringe,
  Scissors,
  Baby,
  Bone,
  Brain,
  Eye,
  Thermometer,
  Droplets,
  Shield,
  Building2
} from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    // Prevent body scroll when menu is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  };

  const closeMenu = () => {
    setIsOpen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo-container">
          <Hospital className="hospital-icon" size={32} />
          <a href="/" className="alogo">
            <h2 className="logo">
              CityCare <span className="logo-highlight">Hospital</span>
            </h2>
          </a>
        </div>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <a href="/" className="nav-link" onClick={closeMenu}>
            <Home className="nav-icon" size={20} />
            <span>Home</span>
          </a>
          
          <a href="/services" className="nav-link" onClick={closeMenu}>
            <Activity className="nav-icon" size={20} />
            <span>Services</span>
          </a>
          
          <a href="/about" className="nav-link" onClick={closeMenu}>
            <Building2 className="nav-icon" size={20} />
            <span>About</span>
          </a>
          
          <a href="/appointment" className="nav-link appointment-btn" onClick={closeMenu}>
            <Calendar className="nav-icon" size={20} />
            <span>Book Appointment</span>
          </a>
          
          <a href="/contact" className="nav-link" onClick={closeMenu}>
            <Mail className="nav-icon" size={20} />
            <span>Contact</span>
          </a>
        </div>

        <button 
          className={`mobile-menu-btn ${isOpen ? 'open' : ''}`} 
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <style jsx>{`
        .navbar {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 1rem 2rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .alogo {
          text-decoration: none;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          z-index: 2;
        }

        .hospital-icon {
          color: white;
          transition: all 0.3s ease;
        }

        .hospital-icon:hover {
          transform: rotate(10deg) scale(1.1);
          filter: drop-shadow(0 4px 8px rgba(255, 255, 255, 0.3));
        }

        .logo {
          color: white;
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
          letter-spacing: -0.5px;
        }

        .logo-highlight {
          font-weight: 300;
          opacity: 0.9;
        }

        .nav-links {
          display: flex;
          gap: 1.5rem;
          align-items: center;
          transition: all 0.3s ease;
        }

        .nav-link {
          color: white;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 500;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-icon {
          transition: all 0.3s ease;
        }

        .nav-link:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }

        .nav-link:hover .nav-icon {
          transform: scale(1.1);
          filter: drop-shadow(0 2px 4px rgba(255, 255, 255, 0.3));
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: white;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 80%;
        }

        .appointment-btn {
          background: white;
          color: #667eea !important;
          font-weight: 600;
          padding: 0.6rem 1.5rem !important;
          border-radius: 50px !important;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .appointment-btn .nav-icon {
          color: #667eea;
        }

        .appointment-btn:hover {
          background: #f8f9fa;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .appointment-btn::after {
          display: none;
        }

        .mobile-menu-btn {
          display: none;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 8px;
          z-index: 10;
          border-radius: 8px;
          transition: all 0.3s ease;
          color: white;
        }

        .mobile-menu-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          transform: scale(1.05);
        }

        /* Responsive Design */
        @media screen and (max-width: 768px) {
          .navbar {
            padding: 0.8rem 1rem;
          }

          .mobile-menu-btn {
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .nav-links {
            display: flex;
            flex-direction: column;
            position: fixed;
            top: 0;
            right: -100%;
            width: 80%;
            max-width: 400px;
            height: 100vh;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 98%);
            padding: 80px 2rem 2rem;
            gap: 1.5rem;
            box-shadow: -5px 0 30px rgba(0, 0, 0, 0.3);
            transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 5;
            overflow-y: auto;
          }

          .nav-links.active {
            right: 0;
          }

          .nav-link {
            width: 100%;
            text-align: left;
            padding: 1rem;
            font-size: 1.1rem;
            opacity: 0;
            transform: translateX(20px);
            animation: slideInLink 0.4s ease forwards;
            display: flex;
            align-items: center;
            gap: 1rem;
          }

          .nav-icon {
            width: 24px;
            height: 24px;
          }

          .nav-links.active .nav-link {
            animation: slideInLink 0.4s ease forwards;
          }

          .nav-links.active .nav-link:nth-child(1) { animation-delay: 0.1s; }
          .nav-links.active .nav-link:nth-child(2) { animation-delay: 0.2s; }
          .nav-links.active .nav-link:nth-child(3) { animation-delay: 0.3s; }
          .nav-links.active .nav-link:nth-child(4) { animation-delay: 0.4s; }
          .nav-links.active .nav-link:nth-child(5) { animation-delay: 0.5s; }

          .nav-link:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: translateX(5px);
          }

          .appointment-btn {
            width: auto;
            margin-top: 0.5rem;
            justify-content: center;
          }

          /* Overlay when menu is open */
          .nav-links.active::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: -1;
            animation: fadeIn 0.3s ease;
          }
        }

        @media screen and (max-width: 480px) {
          .logo {
            font-size: 1.2rem;
          }

          .hospital-icon {
            width: 24px;
            height: 24px;
          }

          .nav-links {
            width: 85%;
            padding: 70px 1.5rem 1.5rem;
          }

          .nav-link {
            padding: 0.8rem;
            font-size: 1rem;
          }

          .nav-icon {
            width: 20px;
            height: 20px;
          }
        }

        @keyframes slideInLink {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        /* Prevent body scroll when menu is open */
        @media screen and (max-width: 768px) {
          body.menu-open {
            overflow: hidden;
          }
        }

        /* Smooth scrolling for the whole page */
        html {
          scroll-behavior: smooth;
        }

        /* Focus styles for accessibility */
        .nav-link:focus-visible,
        .mobile-menu-btn:focus-visible {
          outline: 2px solid white;
          outline-offset: 2px;
        }
      `}</style>
    </nav>
  );
}

export default Navbar;