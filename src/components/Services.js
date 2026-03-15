import React from "react";
import {
  Heart,
  Brain,
  Bone,
  Ambulance,
  Baby,
  Eye,
  Stethoscope,
  Microscope,
  HeartPulse,
  Users,
  Calendar,
  ArrowRight,
  CheckCircle,
  GraduationCap,
  Briefcase,
  UserCircle,
  UserCheck,
  Building2,
  ChevronRight,
  Syringe,
  Pill,
  Droplets,
  Thermometer
} from "lucide-react";

function Services() {
  const services = [
    {
      icon: HeartPulse,
      title: "Cardiology",
      description: "Comprehensive heart care including diagnosis, treatment, and preventive cardiology services with state-of-the-art technology.",
      doctor: {
        name: "Dr. Ram",
        qualification: "MD, DM (Cardiology)",
        experience: "15+ years",
        image: UserCircle
      },
      features: ["Echocardiography", "Angioplasty", "Heart Surgery", "Preventive Care"],
      color: "#ff6b6b"
    },
    {
      icon: Brain,
      title: "Neurology",
      description: "Advanced treatment for brain and nervous system disorders with experienced neurologists and modern diagnostic tools.",
      doctor: {
        name: "Dr. Sri Ram",
        qualification: "MD, DM (Neurology)",
        experience: "18+ years",
        image: UserCheck
      },
      features: ["Brain Surgery", "Stroke Treatment", "Epilepsy Care", "Neurological Rehab"],
      color: "#4ecdc4"
    },
    {
      icon: Bone,
      title: "Orthopedics",
      description: "Specialized care for bones, joints, and muscles including surgeries, sports medicine, and comprehensive rehabilitation.",
      doctor: {
        name: "Dr. Anjali Desai",
        qualification: "MS (Orthopedics)",
        experience: "12+ years",
        image: UserCircle
      },
      features: ["Joint Replacement", "Sports Medicine", "Spine Surgery", "Physical Therapy"],
      color: "#f9ca24"
    },
    {
      icon: Ambulance,
      title: "Emergency Care",
      description: "24/7 emergency medical services with rapid response teams and critical care specialists always on standby.",
      doctor: {
        name: "Dr. Sanjay Gupta",
        qualification: "MD (Emergency Medicine)",
        experience: "20+ years",
        image: UserCheck
      },
      features: ["Trauma Care", "Critical Care", "Ambulance Services", "Emergency Surgery"],
      color: "#e74c3c"
    },
    {
      icon: Baby,
      title: "Pediatrics",
      description: "Comprehensive healthcare for children from infancy through adolescence with child-friendly environment.",
      doctor: {
        name: "Dr. Meera Nair",
        qualification: "MD (Pediatrics)",
        experience: "14+ years",
        image: UserCircle
      },
      features: ["Newborn Care", "Vaccinations", "Child Development", "Pediatric Emergency"],
      color: "#6c5ce7"
    },
    {
      icon: Eye,
      title: "Ophthalmology",
      description: "Complete eye care services from routine checkups to advanced surgical procedures for all age groups.",
      doctor: {
        name: "Dr. Vikram Singh",
        qualification: "MS (Ophthalmology)",
        experience: "16+ years",
        image: UserCheck
      },
      features: ["Cataract Surgery", "LASIK", "Glaucoma Care", "Pediatric Eye Care"],
      color: "#00b894"
    },
    {
      icon: Pill,
      title: "Dental Care",
      description: "Comprehensive dental services including preventive care, cosmetic dentistry, and oral surgeries.",
      doctor: {
        name: "Dr. Kavita Reddy",
        qualification: "MDS (Periodontics)",
        experience: "10+ years",
        image: UserCircle
      },
      features: ["Teeth Whitening", "Root Canal", "Dental Implants", "Orthodontics"],
      color: "#fdcb6e"
    },
    {
      icon: Microscope,
      title: "Diagnostics",
      description: "Advanced diagnostic services with modern laboratory equipment and accurate reporting by experts.",
      doctor: {
        name: "Dr. Arun Prakash",
        qualification: "MD (Pathology)",
        experience: "22+ years",
        image: UserCheck
      },
      features: ["Blood Tests", "MRI & CT Scan", "X-Ray", "Health Checkups"],
      color: "#a29bfe"
    }
  ];

  const stats = [
    { icon: Users, number: "50+", label: "Specialist Doctors" },
    { icon: Ambulance, number: "24/7", label: "Emergency Care" },
    { icon: Building2, number: "15+", label: "Departments" },
    { icon: Heart, number: "10k+", label: "Happy Patients" }
  ];

  const handleBookAppointment = (doctorName, department) => {
    // Store the selected doctor in localStorage
    localStorage.setItem('selectedDoctor', JSON.stringify({
      name: doctorName,
      department: department
    }));
    // Navigate to appointment page
    window.location.href = '/appointment';
  };

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        {/* Header */}
        <div className="services-header">
          <div className="section-badge">
            <Stethoscope size={16} />
            <span>Our Specialists & Services</span>
          </div>
          <h2 className="section-title">
            Expert Doctors <span className="title-highlight">& Specialized Care</span>
          </h2>
          <p className="section-description">
            Meet our team of experienced specialist doctors dedicated to providing 
            the highest quality healthcare with personalized attention.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const DoctorIcon = service.doctor.image;
            
            return (
              <div key={index} className="service-card">
                <div className="card-header">
                  <div className="card-icon-wrapper">
                    <IconComponent className="card-icon" size={32} />
                  </div>
                  <h3 className="card-title">{service.title}</h3>
                </div>
                
                {/* Doctor Info */}
                <div className="doctor-info">
                  <div className="doctor-avatar-wrapper">
                    <DoctorIcon className="doctor-avatar" size={32} />
                  </div>
                  <div className="doctor-details">
                    <h4 className="doctor-name">{service.doctor.name}</h4>
                    <p className="doctor-qualification">
                      <GraduationCap size={12} />
                      {service.doctor.qualification}
                    </p>
                    <p className="doctor-experience">
                      <Briefcase size={12} />
                      {service.doctor.experience} experience
                    </p>
                  </div>
                </div>

                <p className="card-description">{service.description}</p>
                
                {/* Features List */}
                <ul className="features-list">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <CheckCircle className="feature-bullet" size={16} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Action Buttons */}
                <div className="card-actions">
                  <button 
                    onClick={() => handleBookAppointment(service.doctor.name, service.title)}
                    className="book-appointment-btn"
                  >
                    <Calendar size={16} />
                    Book with {service.doctor.name.split(' ')[1]}
                    <ChevronRight size={16} className="arrow" />
                  </button>
                  
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className="services-stats">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="stat-item">
                <IconComponent className="stat-icon" size={32} />
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            );
          })}
        </div>

      </div>

      <style jsx>{`
        .services-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 6rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .services-section::before {
          content: '';
          position: absolute;
          top: -20%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(102, 126, 234, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .services-section::after {
          content: '';
          position: absolute;
          bottom: -20%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(118, 75, 162, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .services-container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .services-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 0.5rem 1.5rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 600;
          letter-spacing: 1px;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
          animation: fadeInDown 0.8s ease;
        }

        .section-title {
          font-size: clamp(2rem, 5vw, 3rem);
          color: #2d3748;
          margin-bottom: 1.5rem;
          font-weight: 700;
          line-height: 1.2;
          animation: fadeInUp 0.8s ease 0.2s both;
        }

        .title-highlight {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-description {
          font-size: clamp(1rem, 2vw, 1.2rem);
          color: #4a5568;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.8;
          animation: fadeInUp 0.8s ease 0.4s both;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .service-card {
          background: white;
          border-radius: 24px;
          padding: 2rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          animation: fadeInUp 0.8s ease forwards;
          opacity: 0;
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .service-card:nth-child(1) { animation-delay: 0.1s; }
        .service-card:nth-child(2) { animation-delay: 0.2s; }
        .service-card:nth-child(3) { animation-delay: 0.3s; }
        .service-card:nth-child(4) { animation-delay: 0.4s; }
        .service-card:nth-child(5) { animation-delay: 0.5s; }
        .service-card:nth-child(6) { animation-delay: 0.6s; }
        .service-card:nth-child(7) { animation-delay: 0.7s; }
        .service-card:nth-child(8) { animation-delay: 0.8s; }

        .service-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(102, 126, 234, 0.2);
        }

        .service-card::before {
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

        .service-card:hover::before {
          transform: scaleX(1);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .card-icon-wrapper {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          animation: pulse 2s infinite;
        }

        .card-icon {
          color: white;
        }

        .card-title {
          font-size: 1.5rem;
          color: #2d3748;
          font-weight: 600;
          margin: 0;
        }

        .doctor-info {
          display: flex;
          gap: 1rem;
          background: linear-gradient(135deg, #f5f7fa 0%, #e9ecef 100%);
          padding: 1rem;
          border-radius: 16px;
          margin-bottom: 1.5rem;
          border: 1px solid rgba(102, 126, 234, 0.1);
        }

        .doctor-avatar-wrapper {
          background: white;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        .doctor-avatar {
          color: #667eea;
        }

        .doctor-details {
          flex: 1;
        }

        .doctor-name {
          font-size: 1.1rem;
          color: #2d3748;
          font-weight: 600;
          margin: 0 0 0.3rem 0;
        }

        .doctor-qualification {
          font-size: 0.85rem;
          color: #667eea;
          font-weight: 500;
          margin: 0 0 0.3rem 0;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .doctor-experience {
          font-size: 0.85rem;
          color: #718096;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .card-description {
          color: #718096;
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .features-list {
          list-style: none;
          padding: 0;
          margin: 0 0 1.5rem 0;
          flex: 1;
        }

        .features-list li {
          color: #4a5568;
          font-size: 0.9rem;
          padding: 0.3rem 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .feature-bullet {
          color: #667eea;
          flex-shrink: 0;
        }

        .card-actions {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-top: auto;
        }

        .book-appointment-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          text-decoration: none;
          padding: 0.8rem 1.2rem;
          border-radius: 12px;
          font-weight: 600;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          flex: 2;
          justify-content: center;
          border: none;
          cursor: pointer;
        }

        .book-appointment-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(102, 126, 234, 0.4);
        }

        .learn-more {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          color: #667eea;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          flex: 1;
          padding: 0.8rem;
          border-radius: 12px;
          border: 2px solid #667eea;
          background: transparent;
        }

        .learn-more:hover {
          background: #667eea;
          color: white;
        }

        .arrow {
          transition: transform 0.3s ease;
        }

        .book-appointment-btn:hover .arrow,
        .learn-more:hover .arrow {
          transform: translateX(5px);
        }

        .services-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          background: white;
          border-radius: 30px;
          padding: 3rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          margin-top: 3rem;
          animation: fadeInUp 0.8s ease 0.9s both;
        }

        .stat-item {
          text-align: center;
          position: relative;
        }

        .stat-item:not(:last-child)::after {
          content: '';
          position: absolute;
          right: -1rem;
          top: 50%;
          transform: translateY(-50%);
          width: 2px;
          height: 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          opacity: 0.2;
        }

        .stat-icon {
          color: #667eea;
          margin-bottom: 0.5rem;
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

        .view-all-doctors {
          text-align: center;
          margin-top: 4rem;
        }

        .view-all-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.8rem;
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

        .view-all-btn:hover {
          background: #667eea;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.3);
        }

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

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @media screen and (max-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media screen and (max-width: 768px) {
          .services-section {
            padding: 4rem 1.5rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .services-stats {
            grid-template-columns: repeat(2, 1fr);
            padding: 2rem;
            gap: 1.5rem;
          }

          .stat-item:not(:last-child)::after {
            display: none;
          }

          .stat-number {
            font-size: 2rem;
          }

          .card-actions {
            flex-direction: column;
          }

          .book-appointment-btn,
          .learn-more {
            width: 100%;
          }
        }

        @media screen and (max-width: 480px) {
          .services-section {
            padding: 3rem 1rem;
          }

          .section-badge {
            font-size: 0.8rem;
            padding: 0.4rem 1rem;
          }

          .service-card {
            padding: 1.5rem;
          }

          .card-header {
            flex-direction: column;
            text-align: center;
          }

          .doctor-info {
            flex-direction: column;
            text-align: center;
          }

          .doctor-avatar-wrapper {
            margin: 0 auto;
          }

          .services-stats {
            grid-template-columns: 1fr;
            padding: 1.5rem;
          }

          .stat-number {
            font-size: 1.8rem;
          }
        }
      `}</style>
    </section>
  );
}

export default Services;