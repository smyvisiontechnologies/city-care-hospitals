import React from "react";

function Home() {
  return (
    <section id="home" className="home-section">
      {/* Hero Section with Image */}
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <img 
          src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=500&auto=format&fit=crop&w=2072&q=80" 
          alt="Modern CityCare Hospital Building" 
          className="hero-image"
        />
        <div className="hero-content">
          <div className="badge">🏥 Welcome to Excellence in Healthcare</div>
          <h1 className="hero-title">
            CityCare <span className="title-highlight">Hospital</span>
          </h1>
          <p className="hero-description">
            Where Advanced Medical Technology Meets Compassionate Care. 
            Serving the community with excellence for over 25 years.
          </p>
          <div className="hero-buttons">
            <a href="/appointment" className="hero-btn-primary">
              <span className="btn-icon">📅</span>
              Book Appointment
            </a>
            <a href="/contact" className="hero-btn-secondary">
              <span className="btn-icon">🚑</span>
              Emergency 24/7
            </a>
          </div>
        </div>
      </div>

      <div className="home-container">
        {/* Trust Indicators */}
        <div className="trust-badges">
          <div className="trust-item">
            <span className="trust-icon">🏆</span>
            <span>NABH Accredited</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">⭐</span>
            <span>4.8/5 Patient Rating</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">💳</span>
            <span>Insurance Accepted</span>
          </div>
          <div className="trust-item">
            <span className="trust-icon">🌡️</span>
            <span>COVID Safe</span>
          </div>
        </div>

        {/* Welcome Message */}
        <div className="welcome-section">
          <h2 className="section-title">
            Providing World-Class <span className="title-highlight">Healthcare</span>
          </h2>
          <p className="section-description">
            At CityCare Hospital, we believe in delivering exceptional medical care with 
            a personal touch. Our state-of-the-art facility, combined with our team of 
            dedicated healthcare professionals, ensures that every patient receives the 
            highest quality treatment in a comfortable and caring environment.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🏥</div>
            <h3 className="feature-title">24/7 Emergency Services</h3>
            <p className="feature-text">Round-the-clock emergency care with rapid response teams and fully equipped ambulances</p>
            <div className="feature-stats">Response Time: {'<'} 10 mins</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👨‍⚕️</div>
            <h3 className="feature-title">Qualified Doctors</h3>
            <p className="feature-text">Expert medical professionals with years of experience in various specialties</p>
            <div className="feature-stats">100+ Specialists</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔬</div>
            <h3 className="feature-title">Modern Equipment</h3>
            <p className="feature-text">State-of-the-art medical technology for accurate diagnosis and treatment</p>
            <div className="feature-stats">Latest Technology</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏠</div>
            <h3 className="feature-title">Comfortable Rooms</h3>
            <p className="feature-text">Modern, clean, and comfortable patient rooms for speedy recovery</p>
            <div className="feature-stats">Private & Shared Options</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3 className="feature-title">Patient-Centered Care</h3>
            <p className="feature-text">Personalized attention and care plans for every patient's unique needs</p>
            <div className="feature-stats">98% Patient Satisfaction</div>
          </div>

          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3 className="feature-title">Affordable Treatments</h3>
            <p className="feature-text">Quality healthcare at competitive prices with transparent billing</p>
            <div className="feature-stats">EMI Options Available</div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="home-stats">
          <div className="stat-item">
            <span className="stat-number">25+</span>
            <span className="stat-label">Years of Excellence</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">50k+</span>
            <span className="stat-label">Happy Patients</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100+</span>
            <span className="stat-label">Expert Doctors</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">15+</span>
            <span className="stat-label">Specialties</span>
          </div>
        </div>

        {/* Services Preview */}
        <div className="services-preview">
          <h2 className="section-title">Our <span className="title-highlight">Specialties</span></h2>
          <div className="specialties-grid">
            <div className="specialty-item">
              <span className="specialty-icon">❤️</span>
              <span>Cardiology</span>
            </div>
            <div className="specialty-item">
              <span className="specialty-icon">🧠</span>
              <span>Neurology</span>
            </div>
            <div className="specialty-item">
              <span className="specialty-icon">🦴</span>
              <span>Orthopedics</span>
            </div>
            <div className="specialty-item">
              <span className="specialty-icon">👶</span>
              <span>Pediatrics</span>
            </div>
            <div className="specialty-item">
              <span className="specialty-icon">🤰</span>
              <span>Gynecology</span>
            </div>
            <div className="specialty-item">
              <span className="specialty-icon">🔬</span>
              <span>Radiology</span>
            </div>
            <div className="specialty-item">
              <span className="specialty-icon">💊</span>
              <span>Pharmacy</span>
            </div>
            <div className="specialty-item">
              <span className="specialty-icon">🩺</span>
              <span>General Medicine</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="cta-section">
          <h2 className="cta-title">Your Health Is Our Priority</h2>
          <p className="cta-description">Experience the best healthcare services with our team of experts</p>
          <div className="cta-container">
            <a href="/appointment" className="cta-button-primary">
              Book Appointment
              <span className="button-arrow">→</span>
            </a>
            <a href="/services" className="cta-button-secondary">
              View All Services
            </a>
          </div>
        </div>

        {/* Testimonial Preview */}
        <div className="testimonial-preview">
          <div className="testimonial-icon">💬</div>
          <p className="testimonial-quote">
            "The care and attention I received at CityCare Hospital was exceptional. 
            The doctors and staff went above and beyond to ensure my comfort and recovery."
          </p>
          <div className="testimonial-author">
            <span className="author-name">- Siva</span>
            <span className="author-rating">★★★★★</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .home-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
          position: relative;
          overflow-x: hidden;
        }

        /* Hero Section */
        .hero-section {
          position: relative;
          height: 80vh;
          min-height: 600px;
          overflow: hidden;
        }

        .hero-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          animation: zoomIn 20s ease infinite alternate;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%);
          z-index: 1;
        }

        .hero-content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          text-align: center;
          color: white;
          z-index: 2;
          width: 90%;
          max-width: 800px;
        }

        .hero-title {
          font-size: 4rem;
          margin-bottom: 1.5rem;
          font-weight: 700;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
          animation: fadeInUp 1s ease;
        }

        .hero-description {
          font-size: 1.3rem;
          margin-bottom: 2rem;
          line-height: 1.6;
          text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
          animation: fadeInUp 1s ease 0.2s both;
        }

        .hero-buttons {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          animation: fadeInUp 1s ease 0.4s both;
          width: 80%;
          
        }

        .hero-btn-primary, .hero-btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .hero-btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .hero-btn-secondary {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          backdrop-filter: blur(10px);
          border: 2px solid white;
        }

        .hero-btn-primary:hover, .hero-btn-secondary:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 25px rgba(0, 0, 0, 0.3);
        }

        .btn-icon {
          font-size: 1.2rem;
        }

        .home-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
          position: relative;
          z-index: 1;
        }

        /* Trust Badges */
        .trust-badges {
          display: flex;
          justify-content: center;
          gap: 3rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }

        .trust-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          padding: 0.8rem 1.5rem;
          border-radius: 50px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          font-weight: 500;
          color: #2d3748;
        }

        .trust-icon {
          font-size: 1.2rem;
        }

        /* Welcome Section */
        .welcome-section {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title {
          font-size: 2.5rem;
          color: #2d3748;
          margin-bottom: 1rem;
        }

        .section-description {
          font-size: 1.1rem;
          color: #4a5568;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.8;
        }

        .title-highlight {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Features Grid */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .feature-card {
          background: white;
          padding: 2rem;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .feature-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(102, 126, 234, 0.2);
        }

        .feature-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          transform: scaleX(0);
          transition: transform 0.3s ease;
        }

        .feature-card:hover::before {
          transform: scaleX(1);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .feature-title {
          color: #2d3748;
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .feature-text {
          color: #718096;
          font-size: 0.9rem;
          line-height: 1.5;
          margin-bottom: 1rem;
        }

        .feature-stats {
          display: inline-block;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          color: #667eea;
          padding: 0.3rem 1rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        /* Stats Section */
        .home-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          margin-bottom: 4rem;
          padding: 3rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 30px;
          color: white;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          display: block;
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 1rem;
          opacity: 0.9;
        }

        /* Specialties Grid */
        .services-preview {
          margin-bottom: 4rem;
        }

        .specialties-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          margin-top: 2rem;
        }

        .specialty-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: white;
          padding: 1rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          font-weight: 500;
          color: #2d3748;
        }

        .specialty-item:hover {
          transform: translateX(5px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.15);
          color: #667eea;
        }

        .specialty-icon {
          font-size: 1.5rem;
        }

        /* CTA Section */
        .cta-section {
          text-align: center;
          padding: 4rem;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border-radius: 30px;
          margin-bottom: 4rem;
        }

        .cta-title {
          font-size: 2.5rem;
          color: #2d3748;
          margin-bottom: 1rem;
        }

        .cta-description {
          font-size: 1.1rem;
          color: #4a5568;
          margin-bottom: 2rem;
        }

        .cta-container {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
        }

        .cta-button-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          text-decoration: none;
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .cta-button-secondary {
          display: inline-flex;
          align-items: center;
          background: transparent;
          color: #667eea;
          text-decoration: none;
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          border: 2px solid #667eea;
          transition: all 0.3s ease;
        }

        .cta-button-primary:hover, .cta-button-secondary:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 25px rgba(102, 126, 234, 0.3);
        }

        .cta-button-secondary:hover {
          background: #667eea;
          color: white;
        }

        .button-arrow {
          transition: transform 0.3s ease;
        }

        .cta-button-primary:hover .button-arrow {
          transform: translateX(5px);
        }

        /* Testimonial Preview */
        .testimonial-preview {
          text-align: center;
          padding: 3rem;
          background: white;
          border-radius: 30px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .testimonial-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          color: #667eea;
        }

        .testimonial-quote {
          font-size: 1.2rem;
          color: #2d3748;
          line-height: 1.8;
          max-width: 800px;
          margin: 0 auto 2rem;
          font-style: italic;
        }

        .testimonial-author {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .author-name {
          font-weight: 600;
          color: #2d3748;
        }

        .author-rating {
          color: #fbbf24;
          font-size: 1.2rem;
        }

        /* Badge */
        .badge {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 1px;
          margin-bottom: 2rem;
          text-transform: uppercase;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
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

        @keyframes zoomIn {
          from {
            transform: scale(1);
          }
          to {
            transform: scale(1.1);
          }
        }

        /* Responsive Design */
        @media screen and (max-width: 1024px) {
          .hero-title {
            font-size: 3rem;
          }

          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .specialties-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media screen and (max-width: 768px) {
          .hero-section {
            height: 70vh;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-description {
            font-size: 1.1rem;
          }

          .hero-buttons {
            flex-direction: column;
            gap: 1rem;
          }

          .hero-btn-primary, .hero-btn-secondary {
            width: 100%;
            justify-content: center;
          }

          .home-stats {
            grid-template-columns: repeat(2, 1fr);
            padding: 2rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .specialties-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .cta-section {
            padding: 2rem;
          }

          .cta-container {
            flex-direction: column;
            align-items: center;
          }

          .cta-button-primary, .cta-button-secondary {
            width: 100%;
            max-width: 300px;
            justify-content: center;
          }
        }

        @media screen and (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }

          .hero-description {
            font-size: 1rem;
          }

          .trust-badges {
            gap: 1rem;
          }

          .trust-item {
            width: 100%;
            justify-content: center;
          }

          .specialties-grid {
            grid-template-columns: 1fr;
          }

          .stat-number {
            font-size: 2rem;
          }

          .stat-label {
            font-size: 0.9rem;
          }

          .testimonial-quote {
            font-size: 1rem;
          }
        }
      `}</style>
    </section>
  );
}

export default Home;