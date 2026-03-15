import React from "react";
import {
  Heart,
  Stethoscope,
  Users,
  Ambulance,
  Brain,
  Bone,
  Baby,
  Venus,
  Microscope,
  Target,
  Star,
  Shield,
  Award,
  Clock,
  Phone,
  Building2,
  HeartPulse,
  Telescope,
  HandHeart,
  HeartHandshake,
  Rocket,
  Sparkles,
  CheckCircle,
  Quote,
  ChevronRight
} from "lucide-react";

function About() {
  const stats = [
    { number: "15+", label: "Years of Excellence", icon: Award },
    { number: "50+", label: "Specialist Doctors", icon: Stethoscope },
    { number: "10k+", label: "Happy Patients", icon: Heart },
    { number: "24/7", label: "Emergency Care", icon: Ambulance }
  ];

  const features = [
    {
      icon: HeartPulse,
      title: "Advanced Cardiology",
      description: "State-of-the-art heart care with modern diagnostic equipment and expert cardiologists."
    },
    {
      icon: Brain,
      title: "Neurology Center",
      description: "Comprehensive neurological care with advanced imaging and treatment facilities."
    },
    {
      icon: Bone,
      title: "Orthopedics",
      description: "Specialized bone and joint care with modern surgical techniques."
    },
    {
      icon: Baby,
      title: "Pediatrics",
      description: "Dedicated child healthcare with experienced pediatricians and child-friendly environment."
    },
    {
      icon: Venus,
      title: "Women's Health",
      description: "Complete healthcare for women including maternity and gynecology services."
    },
    {
      icon: Microscope,
      title: "Diagnostics",
      description: "Advanced laboratory and imaging services for accurate diagnosis."
    }
  ];

  const milestones = [
    { year: "2008", event: "CityCare Hospital Founded", icon: Building2 },
    { year: "2012", event: "Expanded to 200+ Beds", icon: Users },
    { year: "2015", event: "Advanced Cardiac Center Launched", icon: HeartPulse },
    { year: "2018", event: "NABH Accreditation Received", icon: Award },
    { year: "2020", event: "Telemedicine Services Started", icon: Phone },
    { year: "2023", event: "Multi-Specialty Expansion", icon: Rocket }
  ];

  const values = [
    { icon: HeartHandshake, title: "Compassion", description: "Treating every patient with empathy, respect, and dignity" },
    { icon: Star, title: "Excellence", description: "Striving for the highest standards in medical care" },
    { icon: Shield, title: "Integrity", description: "Honest, ethical, and transparent in all we do" },
    { icon: Sparkles, title: "Innovation", description: "Embracing new technologies and treatment methods" }
  ];

  const whyChooseItems = [
    { icon: Users, title: "Expert Medical Team", description: "Leading specialists and experienced healthcare professionals" },
    { icon: Building2, title: "Modern Facilities", description: "Advanced medical equipment and comfortable patient rooms" },
    { icon: Clock, title: "24/7 Emergency", description: "Round-the-clock emergency services and ambulance support" },
    { icon: HeartHandshake, title: "Affordable Care", description: "Quality healthcare at reasonable costs with insurance support" },
    { icon: Heart, title: "Patient-Centered", description: "Personalized treatment plans and compassionate care" },
    { icon: Phone, title: "Telemedicine", description: "Virtual consultations for your convenience and safety" }
  ];

  return (
    <section id="about" className="about-section">
      {/* Decorative Elements */}
      <div className="about-decoration"></div>
      <div className="about-decoration-2"></div>

      <div className="about-container">
        {/* Header */}
        <div className="about-header">
          <div className="section-badge">
            <Building2 className="badge-icon" size={20} />
            <span>About Us</span>
          </div>
          <h2 className="section-title">
            Welcome to <span className="title-highlight">CityCare Hospital</span>
          </h2>
          <p className="section-subtitle">
            Your Trusted Partner in Healthcare Excellence
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="about-grid">
          {/* Left Column - Story */}
          <div className="about-story fade-in-left">
            <div className="story-card">
              <h3>Our Story</h3>
              <p className="story-highlight">
                Serving communities with compassion and excellence for over 15 years.
              </p>
              <p>
                CityCare Hospital began with a simple mission: to provide quality healthcare 
                that's accessible, affordable, and patient-centered. What started as a small 
                clinic has grown into a multi-specialty hospital trusted by thousands of families.
              </p>
              <p>
                Today, we stand as a beacon of hope and healing, combining medical expertise 
                with cutting-edge technology to deliver the best possible outcomes for our patients.
              </p>
              
              {/* Quote */}
              <div className="quote-box">
                <Quote className="quote-icon" size={60} />
                <p>Putting patients first isn't just our policy—it's our promise.</p>
                <span className="quote-author">- Dr. R. Kumar, Founder</span>
              </div>
            </div>
          </div>

          {/* Right Column - Mission & Vision */}
          <div className="about-mission-vision fade-in-right">
            <div className="mission-card">
              <Target className="mission-icon" size={48} />
              <h3>Our Mission</h3>
              <p>
                To provide compassionate, high-quality healthcare services that improve 
                the health and well-being of our community, with a focus on excellence, 
                innovation, and patient-centered care.
              </p>
            </div>

            <div className="vision-card">
              <Telescope className="vision-icon" size={48} />
              <h3>Our Vision</h3>
              <p>
                To be the most trusted healthcare provider, recognized for clinical excellence, 
                compassionate care, and positive patient outcomes, while continuously advancing 
                medical practices through innovation and education.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="stat-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <IconComponent className="stat-icon" size={40} />
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            );
          })}
        </div>

        {/* Values Section */}
        <div className="values-section">
          <h3 className="values-title">Our Core Values</h3>
          <div className="values-grid">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="value-item">
                  <IconComponent className="value-icon" size={40} />
                  <h4>{value.title}</h4>
                  <p>{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Features/Specialties */}
        <div className="features-section">
          <h3 className="features-title">Our Specialties</h3>
          <div className="features-grid">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="feature-card fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <IconComponent className="feature-icon" size={48} />
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                  <div className="feature-hover-effect"></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Timeline */}
        <div className="timeline-section">
          <h3 className="timeline-title">Our Journey</h3>
          <div className="timeline">
            {milestones.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="timeline-item">
                  <div className="timeline-year">{item.year}</div>
                  <div className="timeline-content">
                    <IconComponent size={20} className="timeline-icon" />
                    <p>{item.event}</p>
                  </div>
                  {index < milestones.length - 1 && <div className="timeline-line"></div>}
                </div>
              );
            })}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="why-choose-section">
          <h3 className="why-choose-title">Why Choose CityCare?</h3>
          <div className="why-choose-grid">
            {whyChooseItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="why-choose-item">
                  <CheckCircle className="check-icon" size={24} />
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="about-cta">
          <h3>Ready to Experience Quality Healthcare?</h3>
          <p>Book an appointment with our specialists today</p>
          <a href="/appointment" className="cta-button">
            Book Appointment
            <ChevronRight className="cta-arrow" size={20} />
          </a>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          padding: 6rem 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Decorative Elements */
        .about-decoration {
          position: absolute;
          top: -10%;
          right: -5%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(102, 126, 234, 0.05) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .about-decoration-2 {
          position: absolute;
          bottom: -10%;
          left: -5%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(118, 75, 162, 0.05) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .about-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        /* Header Styles */
        .about-header {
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

        /* Main Grid */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        /* Story Card */
        .story-card {
          background: white;
          padding: 2.5rem;
          border-radius: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
          height: 100%;
          transition: transform 0.3s ease;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .story-card:hover {
          transform: translateY(-5px);
        }

        .story-card h3 {
          font-size: 1.8rem;
          color: #2d3748;
          margin-bottom: 1.5rem;
          position: relative;
          display: inline-block;
        }

        .story-card h3::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 60px;
          height: 3px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 3px;
        }

        .story-highlight {
          font-size: 1.2rem;
          color: #667eea;
          font-weight: 600;
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .story-card p {
          color: #4a5568;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .quote-box {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 2rem;
          border-radius: 20px;
          margin-top: 2rem;
          position: relative;
          border-left: 4px solid #667eea;
        }

        .quote-icon {
          color: #667eea;
          opacity: 0.2;
          position: absolute;
          top: -10px;
          left: 10px;
        }

        .quote-box p {
          font-style: italic;
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          position: relative;
          z-index: 1;
        }

        .quote-author {
          color: #667eea;
          font-weight: 600;
          display: block;
          text-align: right;
        }

        /* Mission & Vision */
        .about-mission-vision {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .mission-card, .vision-card {
          background: white;
          padding: 2rem;
          border-radius: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .mission-card:hover, .vision-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 25px 50px rgba(102, 126, 234, 0.15);
        }

        .mission-icon, .vision-icon {
          color: #667eea;
          margin-bottom: 1rem;
        }

        .mission-card h3, .vision-card h3 {
          font-size: 1.5rem;
          color: #2d3748;
          margin-bottom: 1rem;
        }

        .mission-card p, .vision-card p {
          color: #4a5568;
          line-height: 1.8;
        }

        /* Stats Grid */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          margin: 4rem 0;
        }

        .stat-card {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.15);
        }

        .stat-icon {
          color: #667eea;
          margin-bottom: 1rem;
          display: block;
          margin-left: auto;
          margin-right: auto;
        }

        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #4a5568;
          font-size: 1rem;
          font-weight: 500;
        }

        /* Values Section */
        .values-section {
          margin: 4rem 0;
        }

        .values-title {
          text-align: center;
          font-size: 2rem;
          color: #2d3748;
          margin-bottom: 3rem;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        .value-item {
          text-align: center;
          padding: 2rem;
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
        }

        .value-item:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.15);
        }

        .value-icon {
          color: #667eea;
          margin-bottom: 1rem;
          display: block;
          margin-left: auto;
          margin-right: auto;
        }

        .value-item h4 {
          color: #2d3748;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .value-item p {
          color: #4a5568;
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* Features Section */
        .features-section {
          margin: 4rem 0;
        }

        .features-title {
          text-align: center;
          font-size: 2rem;
          color: #2d3748;
          margin-bottom: 3rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .feature-card {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(102, 126, 234, 0.15);
        }

        .feature-icon {
          color: #667eea;
          margin-bottom: 1rem;
        }

        .feature-card h4 {
          color: #2d3748;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .feature-card p {
          color: #4a5568;
          line-height: 1.6;
          font-size: 0.95rem;
        }

        .feature-hover-effect {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }

        .feature-card:hover .feature-hover-effect {
          transform: translateX(0);
        }

        /* Timeline */
        .timeline-section {
          margin: 4rem 0;
          padding: 3rem;
          background: white;
          border-radius: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
        }

        .timeline-title {
          text-align: center;
          font-size: 2rem;
          color: #2d3748;
          margin-bottom: 3rem;
        }

        .timeline {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          position: relative;
          flex-wrap: wrap;
        }

        .timeline-item {
          flex: 1;
          text-align: center;
          position: relative;
          min-width: 120px;
        }

        .timeline-year {
          font-size: 1.2rem;
          font-weight: 700;
          color: #667eea;
          margin-bottom: 0.5rem;
        }

        .timeline-content {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 1rem;
          border-radius: 12px;
          font-size: 0.95rem;
          color: #2d3748;
          font-weight: 500;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .timeline-icon {
          color: #667eea;
          flex-shrink: 0;
        }

        .timeline-line {
          position: absolute;
          top: 30px;
          right: -50%;
          width: 100%;
          height: 2px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          opacity: 0.3;
        }

        /* Why Choose Us */
        .why-choose-section {
          margin: 4rem 0;
          padding: 3rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 30px;
          color: white;
        }

        .why-choose-title {
          text-align: center;
          font-size: 2rem;
          margin-bottom: 3rem;
          color: white;
        }

        .why-choose-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .why-choose-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
        }

        .check-icon {
          color: white;
          flex-shrink: 0;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          padding: 4px;
        }

        .why-choose-item h4 {
          color: white;
          margin-bottom: 0.3rem;
          font-size: 1.1rem;
        }

        .why-choose-item p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.95rem;
          line-height: 1.6;
        }

        /* CTA Section */
        .about-cta {
          text-align: center;
          padding: 4rem 2rem;
          background: white;
          border-radius: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.05);
          margin-top: 4rem;
        }

        .about-cta h3 {
          font-size: 2rem;
          color: #2d3748;
          margin-bottom: 1rem;
        }

        .about-cta p {
          color: #4a5568;
          margin-bottom: 2rem;
          font-size: 1.1rem;
        }

        .cta-button {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(102, 126, 234, 0.4);
        }

        .cta-arrow {
          transition: transform 0.3s ease;
        }

        .cta-button:hover .cta-arrow {
          transform: translateX(5px);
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
          .about-section {
            padding: 5rem 1.5rem;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media screen and (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .why-choose-grid {
            grid-template-columns: 1fr;
          }

          .timeline {
            flex-direction: column;
            gap: 2rem;
          }

          .timeline-item {
            width: 100%;
          }

          .timeline-line {
            display: none;
          }

          .about-cta h3 {
            font-size: 1.6rem;
          }
        }

        @media screen and (max-width: 480px) {
          .about-section {
            padding: 3rem 1rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .values-grid {
            grid-template-columns: 1fr;
          }

          .story-card,
          .mission-card,
          .vision-card {
            padding: 1.5rem;
          }

          .stat-card {
            padding: 1.5rem;
          }

          .about-cta {
            padding: 2rem 1rem;
          }

          .about-cta h3 {
            font-size: 1.3rem;
          }

          .cta-button {
            padding: 0.8rem 2rem;
            font-size: 0.95rem;
          }

          .timeline-section {
            padding: 1.5rem;
          }

          .why-choose-section {
            padding: 1.5rem;
          }

          .why-choose-item {
            flex-direction: column;
            text-align: center;
          }

          .check-icon {
            margin: 0 auto;
          }
        }

        /* Touch device optimizations */
        @media (hover: none) and (pointer: coarse) {
          .story-card:hover,
          .mission-card:hover,
          .vision-card:hover,
          .stat-card:hover,
          .value-item:hover,
          .feature-card:hover,
          .cta-button:hover {
            transform: none;
          }

          .feature-card:hover .feature-hover-effect {
            transform: translateX(-100%);
          }
        }

        /* Landscape mode */
        @media screen and (max-height: 600px) and (orientation: landscape) {
          .about-section {
            padding: 3rem 1rem;
          }

          .stats-grid {
            grid-template-columns: repeat(4, 1fr);
          }

          .values-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
}

export default About;