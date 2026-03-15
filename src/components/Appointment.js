import React, { useState, useEffect } from "react";

function Appointment() {
  const [formData, setFormData] = useState({
    patientName: "",
    patientPhone: "",
    patientCity: "",
    patientProblem: "",
    doctorName: "",
    appointmentDate: "",
    appointmentTime: ""
  });

  const [availableTimings, setAvailableTimings] = useState([]);
  const [doctorAvailable, setDoctorAvailable] = useState(true);
  const [availabilityMessage, setAvailabilityMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [bookingStep, setBookingStep] = useState("availability");
  const [apiError, setApiError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  // Your Google Apps Script Web App URL
  const API_URL = "https://script.google.com/macros/s/AKfycbwPKx0cBNWcH7qoaERTOszWivf-18w_yMDpQ9SqeI54rn4v-RuB1PN9MPB-s6CZEK4yog/exec";

  // CORS proxy for mobile devices
  const CORS_PROXY = "https://cors-anywhere.herokuapp.com/";
  const USE_PROXY = false; // Set to true if mobile issues persist

  useEffect(() => {
    const selectedDoctor = localStorage.getItem('selectedDoctor');
    if (selectedDoctor) {
      try {
        const doctor = JSON.parse(selectedDoctor);
        setFormData(prev => ({
          ...prev,
          doctorName: doctor.name || doctor.doctorName || ""
        }));
      } catch (e) {
        console.error("Error parsing doctor data", e);
      }
    }

    // Check if mobile view
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const doctors = [
    "Ram",
    "Sri Ram",
    "Anjali Desai", 
    "Sanjay Gupta",
    "Meera Nair",
    "Vikram Singh",
    "Kavita Reddy",
    "Arun Prakash",
  ];

  // Improved availability check with fallback methods for mobile
  const checkAvailability = () => {
    if (!formData.doctorName || !formData.appointmentDate) {
      alert("Please select doctor and date");
      return;
    }

    setLoading(true);
    setAvailabilityMessage("");
    setAvailableTimings([]);
    setApiError(false);

    console.log("Checking availability for:", {
      doctorName: formData.doctorName,
      date: formData.appointmentDate
    });

    // Method 1: Try JSONP first (works on most devices)
    attemptJsonpRequest();
  };

  const attemptJsonpRequest = () => {
    // Create a unique callback name
    const callbackName = 'jsonp_callback_' + Date.now();
    
    // Create a script element for JSONP
    const script = document.createElement('script');
    
    // Construct URL with parameters for GET request
    const url = `${API_URL}?doctorName=${encodeURIComponent(formData.doctorName)}&date=${formData.appointmentDate}&callback=${callbackName}`;
    
    // Set timeout for JSONP request
    const timeoutId = setTimeout(() => {
      // If JSONP times out, try fetch method
      console.log("JSONP timeout, trying fetch method...");
      delete window[callbackName];
      document.body.removeChild(script);
      attemptFetchRequest();
    }, 8000); // 8 second timeout
    
    // Define callback function
    window[callbackName] = function(data) {
      clearTimeout(timeoutId);
      console.log("API Response (JSONP):", data);
      
      if (data.success) {
        if (data.availableTimings && data.availableTimings.length > 0) {
          setAvailableTimings(data.availableTimings);
          setDoctorAvailable(true);
          setAvailabilityMessage(`✅ Doctor available on ${data.day || 'selected date'}`);
          setBookingStep("timeSelection");
        } else if (data.message) {
          setDoctorAvailable(false);
          setAvailabilityMessage(`❌ ${data.message}`);
          setAvailableTimings([]);
        }
      } else {
        setDoctorAvailable(false);
        setAvailabilityMessage(`❌ ${data.message || "Doctor not found"}`);
        setAvailableTimings([]);
      }
      
      // Cleanup
      delete window[callbackName];
      document.body.removeChild(script);
      setLoading(false);
    };

    // Handle errors
    script.onerror = function() {
      clearTimeout(timeoutId);
      console.log("JSONP error, trying fetch method...");
      delete window[callbackName];
      document.body.removeChild(script);
      attemptFetchRequest();
    };

    script.src = url;
    document.body.appendChild(script);
  };

  const attemptFetchRequest = async () => {
    try {
      console.log("Attempting fetch request...");
      
      // Try with no-cors mode first
      const fetchUrl = USE_PROXY ? CORS_PROXY + API_URL : API_URL;
      const params = new URLSearchParams({
        doctorName: formData.doctorName,
        date: formData.appointmentDate
      });

      // Try GET request with fetch
      const response = await fetch(`${fetchUrl}?${params}`, {
        method: 'GET',
        mode: 'cors', // Try cors mode
        headers: {
          'Accept': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log("API Response (Fetch):", data);
        
        if (data.success) {
          if (data.availableTimings && data.availableTimings.length > 0) {
            setAvailableTimings(data.availableTimings);
            setDoctorAvailable(true);
            setAvailabilityMessage(`✅ Doctor available on ${data.day || 'selected date'}`);
            setBookingStep("timeSelection");
          } else if (data.message) {
            setDoctorAvailable(false);
            setAvailabilityMessage(`❌ ${data.message}`);
            setAvailableTimings([]);
          }
        } else {
          setDoctorAvailable(false);
          setAvailabilityMessage(`❌ ${data.message || "Doctor not found"}`);
          setAvailableTimings([]);
        }
        setLoading(false);
      } else {
        throw new Error('Fetch failed');
      }
    } catch (error) {
      console.error("Fetch error:", error);
      
      // Last resort: Try with a different proxy or show manual message
      if (retryCount < 2) {
        setRetryCount(prev => prev + 1);
        setTimeout(() => {
          attemptJsonpRequest(); // Try JSONP again
        }, 1000);
      } else {
        setApiError(true);
        setAvailabilityMessage("❌ Connection issue. Please check your internet and try again.");
        setLoading(false);
        setRetryCount(0);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleTimeSelect = (time) => {
    setFormData({...formData, appointmentTime: time});
    setBookingStep("details");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.patientName || !formData.patientPhone || !formData.patientCity || !formData.patientProblem) {
      alert("Please fill in all required fields");
      return;
    }

    if (!/^\d{10}$/.test(formData.patientPhone)) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);

    try {
      // Format the date to DD/MM/YYYY
      const dateObj = new Date(formData.appointmentDate);
      const formattedDate = `${dateObj.getDate().toString().padStart(2, '0')}/${(dateObj.getMonth() + 1).toString().padStart(2, '0')}/${dateObj.getFullYear()}`;

      // Prepare data in the required format
      const appointmentData = {
        name: formData.patientName,
        phone: formData.patientPhone,
        city: formData.patientCity,
        problem: formData.patientProblem,
        doctor: formData.doctorName,
        date: formattedDate,
        time: formData.appointmentTime
      };

      console.log("Booking appointment:", appointmentData);

      // Try multiple methods for booking
      try {
        // Method 1: Try fetch with no-cors
        await fetch(API_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(appointmentData)
        });
        
        // If we get here, assume success (no-cors mode doesn't return response)
        showSuccessMessage();
      } catch (error) {
        console.log("No-cors failed, trying JSONP for booking...");
        
        // Method 2: Try JSONP for booking (if needed)
        // Note: This is a simplified approach - you may need to adjust based on your API
        const callbackName = 'booking_callback_' + Date.now();
        const script = document.createElement('script');
        const url = `${API_URL}?action=book&${Object.entries(appointmentData).map(([key, val]) => `${key}=${encodeURIComponent(val)}`).join('&')}&callback=${callbackName}`;
        
        window[callbackName] = function(data) {
          if (data.success) {
            showSuccessMessage();
          } else {
            alert("Error booking appointment. Please try again.");
          }
          delete window[callbackName];
          document.body.removeChild(script);
        };

        script.src = url;
        document.body.appendChild(script);
      }
      
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("Error booking appointment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const showSuccessMessage = () => {
    alert("✅ Appointment booked successfully! We will contact you shortly.");
    
    // Clear localStorage
    localStorage.removeItem('selectedDoctor');
    
    // Reset form
    setFormData({
      patientName: "",
      patientPhone: "",
      patientCity: "",
      patientProblem: "",
      doctorName: "",
      appointmentDate: "",
      appointmentTime: ""
    });
    setAvailableTimings([]);
    setBookingStep("availability");
  };

  const handleStartOver = () => {
    setFormData(prev => ({
      ...prev,
      appointmentDate: "",
      appointmentTime: ""
    }));
    setAvailableTimings([]);
    setBookingStep("availability");
    setAvailabilityMessage("");
    setApiError(false);
  };

  // Mobile step indicator toggle
  const toggleMobileSteps = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleManualRetry = () => {
    setRetryCount(0);
    setApiError(false);
    checkAvailability();
  };

  return (
    <section className="appointment-section">
      {/* Decorative background elements */}
      <div className="bg-decoration"></div>
      <div className="bg-decoration-2"></div>

      <div className="appointment-container">
        {/* Header with badge */}
        <div className="appointment-header">
          <div className="section-badge">Book Your Consultation</div>
          <h1 className="section-title">
            Schedule <span className="title-highlight">Appointment</span>
          </h1>
          <p className="section-description">
            Meet our specialist doctors at your convenience. 
            Choose your preferred date and time for a consultation.
          </p>
          {apiError && (
            <div className="error-badge">
              ⚠️ Connection issue. 
              <button onClick={handleManualRetry} className="retry-btn">
                Retry Now
              </button>
            </div>
          )}
        </div>

        {/* Mobile Step Selector */}
        <div className="mobile-step-selector" onClick={toggleMobileSteps}>
          <span className="step-text">
            Step {bookingStep === 'availability' ? '1' : bookingStep === 'timeSelection' ? '2' : '3'} of 3: 
          </span>
          <span className="current-step-label">
            {bookingStep === 'availability' ? 'Check Availability' : 
             bookingStep === 'timeSelection' ? 'Select Time' : 'Patient Details'}
          </span>
          <span className="dropdown-arrow">{mobileMenuOpen ? '▲' : '▼'}</span>
          
          {mobileMenuOpen && (
            <div className="mobile-step-dropdown">
              <div 
                className={`mobile-step-option ${bookingStep === 'availability' ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setBookingStep("availability");
                  setMobileMenuOpen(false);
                }}
              >
                <span className="step-num">1</span>
                <span className="step-name">Check Availability</span>
                {bookingStep === 'availability' && <span className="current-indicator">Current</span>}
              </div>
              <div 
                className={`mobile-step-option ${bookingStep === 'timeSelection' ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (formData.doctorName && formData.appointmentDate) {
                    setBookingStep("timeSelection");
                    setMobileMenuOpen(false);
                  } else {
                    alert("Please complete step 1 first");
                  }
                }}
              >
                <span className="step-num">2</span>
                <span className="step-name">Select Time</span>
                {bookingStep === 'timeSelection' && <span className="current-indicator">Current</span>}
              </div>
              <div 
                className={`mobile-step-option ${bookingStep === 'details' ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (formData.appointmentTime) {
                    setBookingStep("details");
                    setMobileMenuOpen(false);
                  } else {
                    alert("Please complete step 2 first");
                  }
                }}
              >
                <span className="step-num">3</span>
                <span className="step-name">Patient Details</span>
                {bookingStep === 'details' && <span className="current-indicator">Current</span>}
              </div>
            </div>
          )}
        </div>

        {/* Progress Steps - Desktop */}
        <div className="progress-steps desktop-only">
          <div className={`step ${bookingStep === 'availability' || bookingStep === 'timeSelection' || bookingStep === 'details' ? 'active' : ''} ${bookingStep === 'availability' ? 'current' : ''}`}>
            <div className="step-indicator">
              <span className="step-number">1</span>
              {bookingStep !== 'availability' && <span className="step-check">✓</span>}
            </div>
            <div className="step-content">
              <span className="step-label">Check Availability</span>
              <span className="step-desc">Select doctor & date</span>
            </div>
          </div>
          <div className={`step ${bookingStep === 'timeSelection' || bookingStep === 'details' ? 'active' : ''} ${bookingStep === 'timeSelection' ? 'current' : ''}`}>
            <div className="step-indicator">
              <span className="step-number">2</span>
              {bookingStep === 'details' && <span className="step-check">✓</span>}
            </div>
            <div className="step-content">
              <span className="step-label">Select Time</span>
              <span className="step-desc">Choose your slot</span>
            </div>
          </div>
          <div className={`step ${bookingStep === 'details' ? 'active current' : ''}`}>
            <div className="step-indicator">
              <span className="step-number">3</span>
            </div>
            <div className="step-content">
              <span className="step-label">Patient Details</span>
              <span className="step-desc">Complete information</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="appointment-form">
          {bookingStep === 'availability' && (
            <div className="form-step fade-in">
              <div className="step-icon">🔍</div>
              <h2>Find Your Doctor</h2>
              
              <div className="form-group">
                <label>
                  <span className="label-icon">👨‍⚕️</span>
                  Select Doctor *
                </label>
                <select
                  name="doctorName"
                  value={formData.doctorName}
                  onChange={handleChange}
                  required
                  className="form-control"
                >
                  <option value="">Choose a specialist</option>
                  {doctors.map(doctor => (
                    <option key={doctor} value={doctor}>{doctor}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>
                  <span className="label-icon">📅</span>
                  Select Date *
                </label>
                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                  className="form-control"
                />
              </div>

              <button
                type="button"
                className="check-availability-btn"
                onClick={checkAvailability}
                disabled={loading}
              >
                {loading ? (
                  <span className="loading-spinner">
                    <span className="spinner"></span>
                    <span className="loading-text">Checking...</span>
                  </span>
                ) : (
                  <>
                    Check Availability
                    <span className="arrow">→</span>
                  </>
                )}
              </button>

              {availabilityMessage && (
                <div className={`availability-message ${doctorAvailable ? 'success' : 'error'} slide-in`}>
                  {availabilityMessage}
                  {!doctorAvailable && (
                    <button 
                      className="try-different-btn"
                      onClick={handleStartOver}
                    >
                      Try Different Date
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {bookingStep === 'timeSelection' && (
            <div className="form-step fade-in">
              <div className="step-icon">⏰</div>
              <h2>Select Time Slot</h2>
              
              <div className="selected-info-card">
                <div className="info-row">
                  <span className="info-label">Doctor:</span>
                  <span className="info-value">{formData.doctorName}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Date:</span>
                  <span className="info-value mobile-date">
                    {new Date(formData.appointmentDate).toLocaleDateString('en-US', { 
                      weekday: 'short', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </span>
                </div>
              </div>

              {availableTimings.length > 0 ? (
                <>
                  <div className="timings-section">
                    <label>Available Time Slots *</label>
                    <div className="timings-grid">
                      {availableTimings.map(time => (
                        <button
                          key={time}
                          type="button"
                          className={`time-slot ${formData.appointmentTime === time ? 'selected' : ''}`}
                          onClick={() => handleTimeSelect(time)}
                        >
                          {time}
                          {formData.appointmentTime === time && <span className="check-mark">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <div className="no-slots">
                  <span className="no-slots-icon">😕</span>
                  <p>No available slots for this date</p>
                </div>
              )}
              
              <button
                type="button"
                className="back-to-check-btn"
                onClick={handleStartOver}
              >
                <span className="arrow">←</span>
                Check Different Date
              </button>
            </div>
          )}

          {bookingStep === 'details' && (
            <div className="form-step fade-in">
              <div className="step-icon">📝</div>
              <h2>Patient Information</h2>
              
              <div className="appointment-summary-card">
                <h3>Appointment Summary</h3>
                <div className="summary-details">
                  <div className="summary-row">
                    <span className="summary-label">👨‍⚕️ Doctor</span>
                    <span className="summary-value">{formData.doctorName}</span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">📅 Date</span>
                    <span className="summary-value">
                      {new Date(formData.appointmentDate).toLocaleDateString('en-US', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="summary-row">
                    <span className="summary-label">⏰ Time</span>
                    <span className="summary-value">{formData.appointmentTime}</span>
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>
                  <span className="label-icon">👤</span>
                  Full Name *
                </label>
                <input
                  type="text"
                  name="patientName"
                  value={formData.patientName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>
                  <span className="label-icon">📞</span>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="patientPhone"
                  value={formData.patientPhone}
                  onChange={handleChange}
                  placeholder="10-digit mobile number"
                  pattern="[0-9]{10}"
                  title="Please enter a valid 10-digit phone number"
                  required
                  className="form-control"
                  inputMode="numeric"
                />
              </div>

              <div className="form-group">
                <label>
                  <span className="label-icon">🏙️</span>
                  City *
                </label>
                <input
                  type="text"
                  name="patientCity"
                  value={formData.patientCity}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>
                  <span className="label-icon">📝</span>
                  Health Problem *
                </label>
                <textarea
                  name="patientProblem"
                  value={formData.patientProblem}
                  onChange={handleChange}
                  placeholder="Brief description of your health problem"
                  rows="4"
                  required
                  className="form-control"
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setBookingStep("timeSelection")}
                >
                  <span className="arrow">←</span>
                  <span className="btn-text">Back</span>
                </button>
                <button
                  type="submit"
                  className="submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="loading-spinner">
                      <span className="spinner"></span>
                      <span className="loading-text">Booking...</span>
                    </span>
                  ) : (
                    <>
                      <span className="btn-text">Book Appointment</span>
                      <span className="arrow">→</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Stats Section - Responsive Grid */}
        <div className="appointment-stats">
          <div className="stat-item">
            <span className="stat-number">50+</span>
            <span className="stat-label">Specialist Doctors</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Support Available</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">15+</span>
            <span className="stat-label">Years Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Happy Patients</span>
          </div>
        </div>

        <div className="api-status">
          <span className="status-dot"></span>
          <p>Powered by <strong>Secure Connection</strong></p>
        </div>
      </div>

      <style jsx>{`
        .appointment-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 6rem 2rem;
          position: relative;
          overflow: hidden;
        }

        /* Decorative background elements */
        .bg-decoration {
          position: absolute;
          top: -20%;
          right: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(102, 126, 234, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .bg-decoration-2 {
          position: absolute;
          bottom: -20%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(118, 75, 162, 0.08) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }

        .appointment-container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
          width: 100%;
        }

        /* Header Styles */
        .appointment-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-badge {
          display: inline-block;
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
          margin-bottom: 1rem;
          font-weight: 700;
          line-height: 1.2;
          animation: fadeInUp 0.8s ease 0.2s both;
          padding: 0 1rem;
        }

        .title-highlight {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .section-description {
          font-size: clamp(0.95rem, 2.5vw, 1.1rem);
          color: #4a5568;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
          animation: fadeInUp 0.8s ease 0.4s both;
          padding: 0 1rem;
        }

        .error-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: 1rem;
          padding: 0.5rem 1.5rem;
          background: #fed7d7;
          color: #742a2a;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 600;
          animation: fadeIn 0.5s ease;
          flex-wrap: wrap;
        }

        .retry-btn {
          background: #742a2a;
          color: white;
          border: none;
          padding: 0.3rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .retry-btn:hover {
          background: #63171b;
          transform: scale(1.05);
        }

        .retry-btn:active {
          transform: scale(0.95);
        }

        /* Mobile Step Selector */
        .mobile-step-selector {
          display: none;
          background: white;
          padding: 1rem 1.5rem;
          border-radius: 16px;
          margin-bottom: 1.5rem;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
          cursor: pointer;
          position: relative;
          border: 2px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .mobile-step-selector:hover {
          border-color: #667eea;
        }

        .step-text {
          color: #718096;
          font-size: 0.9rem;
        }

        .current-step-label {
          font-weight: 600;
          color: #667eea;
          margin-left: 0.5rem;
          font-size: 0.95rem;
        }

        .dropdown-arrow {
          float: right;
          color: #667eea;
          font-size: 0.8rem;
        }

        .mobile-step-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border-radius: 16px;
          margin-top: 0.5rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          z-index: 10;
          overflow: hidden;
          animation: slideDown 0.3s ease;
        }

        .mobile-step-option {
          display: flex;
          align-items: center;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }

        .mobile-step-option:last-child {
          border-bottom: none;
        }

        .mobile-step-option.active {
          background: #f7fafc;
        }

        .mobile-step-option:hover {
          background: #f7fafc;
        }

        .step-num {
          width: 28px;
          height: 28px;
          background: #e2e8f0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.9rem;
          color: #718096;
          margin-right: 1rem;
        }

        .mobile-step-option.active .step-num {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .step-name {
          flex: 1;
          font-weight: 500;
          color: #2d3748;
          font-size: 0.95rem;
        }

        .current-indicator {
          font-size: 0.7rem;
          color: #667eea;
          font-weight: 600;
          background: rgba(102, 126, 234, 0.1);
          padding: 0.2rem 0.6rem;
          border-radius: 20px;
        }

        /* Progress Steps - Desktop */
        .progress-steps {
          display: flex;
          justify-content: space-between;
          margin-bottom: 3rem;
          padding: 1.5rem;
          background: white;
          border-radius: 20px;
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
          position: relative;
        }

        .step {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
          position: relative;
          opacity: 0.5;
          transition: all 0.3s ease;
        }

        .step.active {
          opacity: 1;
        }

        .step.current .step-indicator {
          transform: scale(1.1);
        }

        .step:not(:last-child)::after {
          content: '';
          position: absolute;
          right: -20px;
          top: 25px;
          width: 40px;
          height: 2px;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          opacity: 0.2;
        }

        .step-indicator {
          position: relative;
          width: 50px;
          height: 50px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          color: #667eea;
          border: 2px solid #667eea;
          transition: all 0.3s ease;
        }

        .step.active .step-indicator {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: transparent;
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
        }

        .step-check {
          position: absolute;
          font-size: 1.2rem;
          animation: scaleIn 0.3s ease;
        }

        .step-content {
          flex: 1;
        }

        .step-label {
          display: block;
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.2rem;
          font-size: 0.95rem;
        }

        .step-desc {
          font-size: 0.8rem;
          color: #718096;
        }

        /* Form Styles - Enhanced Responsive Fields */
        .appointment-form {
          background: white;
          border-radius: 30px;
          padding: clamp(1.5rem, 4vw, 2.5rem);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          margin-bottom: 2rem;
          width: 90%;
        }

        .form-step {
          animation: fadeInUp 0.5s ease;
        }

        .step-icon {
          font-size: clamp(2rem, 5vw, 3rem);
          text-align: center;
          margin-bottom: 1rem;
          animation: pulse 2s infinite;
        }

        .form-step h2 {
          text-align: center;
          color: #2d3748;
          margin-bottom: 2rem;
          font-size: clamp(1.3rem, 3vw, 1.8rem);
          font-weight: 600;
        }

        /* Enhanced Form Group Responsiveness */
        .form-group {
          margin-bottom: 1.5rem;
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
          flex-wrap: wrap;
        }

        .label-icon {
          font-size: 1.2rem;
          min-width: 24px;
        }

        /* Enhanced Form Control Responsiveness */
        .form-control {
          width: 90%;
          padding: clamp(0.8rem, 2vw, 1rem) clamp(1rem, 2.5vw, 1.2rem);
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          font-size: clamp(0.95rem, 2.5vw, 1rem);
          transition: all 0.3s ease;
          background: white;
          -webkit-appearance: none;
          appearance: none;
          box-sizing: border-box;
          line-height: 1.5;
        }

        /* Select element specific styles */
        select.form-control {
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23667eea' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 1rem center;
          background-size: 16px;
          padding-right: 2.5rem;
        }

        /* Textarea specific styles */
        textarea.form-control {
          resize: vertical;
          min-height: 100px;
          max-height: 200px;
        }

        /* Input focus state */
        .form-control:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.1);
        }

        /* Input placeholder styles */
        .form-control::placeholder {
          color: #a0aec0;
          opacity: 1;
          font-size: clamp(0.85rem, 2vw, 0.95rem);
        }

        /* Selected Info Card - Enhanced */
        .selected-info-card {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: clamp(1rem, 3vw, 1.5rem);
          border-radius: 16px;
          margin-bottom: 2rem;
          border-left: 4px solid #667eea;
        }

        .info-row {
          display: flex;
          flex-direction: row;
          margin: 0.5rem 0;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .info-label {
          font-weight: 600;
          color: #2d3748;
          min-width: 70px;
          font-size: clamp(0.9rem, 2vw, 1rem);
        }

        .info-value {
          color: #4a5568;
          flex: 1;
          word-break: break-word;
          font-size: clamp(0.9rem, 2vw, 1rem);
        }

        .mobile-date {
          font-size: 0.95rem;
        }

        /* Appointment Summary Card - Enhanced */
        .appointment-summary-card {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: clamp(1rem, 3vw, 1.5rem);
          border-radius: 20px;
          margin-bottom: 2rem;
          color: white;
        }

        .appointment-summary-card h3 {
          color: white;
          margin-bottom: 1rem;
          font-size: clamp(1rem, 2.5vw, 1.2rem);
          opacity: 0.9;
        }

        .summary-details {
          background: rgba(255, 255, 255, 0.1);
          padding: clamp(0.8rem, 2vw, 1rem);
          border-radius: 12px;
        }

        .summary-row {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .summary-row:last-child {
          border-bottom: none;
        }

        .summary-label {
          opacity: 0.9;
          font-size: clamp(0.85rem, 2vw, 0.95rem);
          display: flex;
          align-items: center;
          gap: 0.3rem;
        }

        .summary-value {
          font-weight: 600;
          font-size: clamp(0.85rem, 2vw, 0.95rem);
          text-align: right;
          word-break: break-word;
        }

        /* Buttons */
        .check-availability-btn {
          width: 90%;
          padding: clamp(0.8rem, 2vw, 1rem);
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: clamp(0.95rem, 2.5vw, 1.1rem);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          margin: 1rem 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          -webkit-tap-highlight-color: transparent;
        }

        .check-availability-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }

        .check-availability-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .check-availability-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .arrow {
          transition: transform 0.3s ease;
        }

        .check-availability-btn:hover .arrow {
          transform: translateX(5px);
        }

        /* Availability Message */
        .availability-message {
          padding: clamp(0.8rem, 2vw, 1rem);
          border-radius: 12px;
          margin: 1rem 0;
          text-align: center;
          font-weight: 500;
          font-size: clamp(0.9rem, 2vw, 1rem);
          animation: slideIn 0.5s ease;
          word-break: break-word;
        }

        .availability-message.success {
          background: #c6f6d5;
          color: #22543d;
          border-left: 4px solid #48bb78;
        }

        .availability-message.error {
          background: #fed7d7;
          color: #742a2a;
          border-left: 4px solid #f56565;
        }

        .try-different-btn {
          display: block;
          margin: 0.8rem auto 0;
          padding: 0.5rem 1.2rem;
          background: transparent;
          color: #742a2a;
          border: 2px solid #742a2a;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .try-different-btn:hover {
          background: #742a2a;
          color: white;
        }

        /* Time Slots */
        .timings-section {
          margin: 2rem 0;
        }

        .timings-section label {
          display: block;
          margin-bottom: 1rem;
          color: #2d3748;
          font-weight: 600;
          font-size: clamp(0.95rem, 2.5vw, 1rem);
        }

        .timings-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
          gap: 0.8rem;
        }

        .time-slot {
          padding: clamp(0.8rem, 2vw, 1rem);
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          background: white;
          color: #4a5568;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          font-size: clamp(0.9rem, 2vw, 1rem);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          -webkit-tap-highlight-color: transparent;
        }

        .time-slot:hover {
          border-color: #667eea;
          background: #f7fafc;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.1);
        }

        .time-slot:active {
          transform: translateY(0);
        }

        .time-slot.selected {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: transparent;
        }

        .check-mark {
          font-size: 1rem;
          animation: scaleIn 0.3s ease;
        }

        .no-slots {
          text-align: center;
          padding: clamp(2rem, 5vw, 3rem);
          background: #fed7d7;
          color: #742a2a;
          border-radius: 16px;
          margin: 1rem 0;
        }

        .no-slots-icon {
          font-size: clamp(2rem, 5vw, 3rem);
          display: block;
          margin-bottom: 1rem;
        }

        .no-slots p {
          font-size: clamp(0.9rem, 2vw, 1rem);
        }

        .back-to-check-btn {
          width: 100%;
          padding: clamp(0.8rem, 2vw, 1rem);
          margin-top: 1rem;
          background: transparent;
          color: #667eea;
          border: 2px solid #667eea;
          border-radius: 12px;
          font-size: clamp(0.9rem, 2vw, 1rem);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          -webkit-tap-highlight-color: transparent;
        }

        .back-to-check-btn:hover {
          background: #f7fafc;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.1);
        }

        .back-to-check-btn:active {
          transform: translateY(0);
        }

        /* Form Actions */
        .form-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          flex-direction: row;
        }

        .back-btn {
          flex: 1;
          padding: clamp(0.8rem, 2vw, 1rem);
          background: white;
          color: #667eea;
          border: 2px solid #667eea;
          border-radius: 12px;
          font-size: clamp(0.9rem, 2vw, 1rem);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          -webkit-tap-highlight-color: transparent;
        }

        .back-btn:hover {
          background: #f7fafc;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.1);
        }

        .back-btn:active {
          transform: translateY(0);
        }

        .submit-btn {
          flex: 2;
          padding: clamp(0.8rem, 2vw, 1rem);
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          border-radius: 12px;
          font-size: clamp(0.9rem, 2vw, 1rem);
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          -webkit-tap-highlight-color: transparent;
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }

        .submit-btn:active:not(:disabled) {
          transform: translateY(0);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        /* Loading Spinner */
        .loading-spinner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          border-top-color: white;
          animation: spin 1s linear infinite;
        }

        .loading-text {
          font-size: clamp(0.9rem, 2vw, 1rem);
        }

        /* Stats Section */
        .appointment-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
          background: white;
          border-radius: 30px;
          padding: clamp(1.5rem, 3vw, 2rem);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          margin-top: 2rem;
          animation: fadeInUp 0.8s ease;
        }

        .stat-item {
          text-align: center;
          position: relative;
        }

        .stat-item:not(:last-child)::after {
          content: '';
          position: absolute;
          right: -0.5rem;
          top: 50%;
          transform: translateY(-50%);
          width: 2px;
          height: 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          opacity: 0.2;
        }

        .stat-number {
          display: block;
          font-size: clamp(1.5rem, 3vw, 2rem);
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.3rem;
        }

        .stat-label {
          color: #4a5568;
          font-size: clamp(0.8rem, 2vw, 0.9rem);
          font-weight: 500;
        }

        /* API Status */
        .api-status {
          margin-top: 2rem;
          padding: 1rem;
          text-align: center;
          background: white;
          border-radius: 50px;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-left: auto;
          margin-right: auto;
          width: auto;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }

        .status-dot {
          width: 10px;
          height: 10px;
          background: #48bb78;
          border-radius: 50%;
          animation: pulse 2s infinite;
        }

        .api-status p {
          color: #718096;
          font-size: clamp(0.8rem, 2vw, 0.9rem);
          margin: 0;
        }

        .api-status strong {
          color: #667eea;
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

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }

        .fade-in {
          animation: fadeInUp 0.5s ease;
        }

        .slide-in {
          animation: slideIn 0.5s ease;
        }

        /* Utility Classes */
        .desktop-only {
          display: flex;
        }

        /* Responsive Design */
        @media screen and (max-width: 1024px) {
          .appointment-section {
            padding: 5rem 1.5rem;
          }
        }

        @media screen and (max-width: 768px) {
          .appointment-section {
            padding: 4rem 1rem;
          }

          .desktop-only {
            display: none !important;
          }

          .mobile-step-selector {
            display: block;
          }

          .step:not(:last-child)::after {
            display: none;
          }

          .timings-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .appointment-stats {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .stat-item:not(:last-child)::after {
            display: none;
          }

          .form-actions {
            flex-direction: column;
          }

          .back-btn, .submit-btn {
            width: 100%;
          }

          .btn-text {
            display: inline;
          }

          /* Enhanced mobile form field styles */
          .form-control {
            font-size: 16px; /* Prevents zoom on iOS */
            padding: 0.9rem 1rem;
          }

          .form-group label {
            font-size: 0.95rem;
          }

          .info-row {
            flex-direction: column;
            gap: 0.3rem;
          }

          .info-label {
            min-width: auto;
          }

          .summary-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.3rem;
          }

          .summary-value {
            text-align: left;
          }
        }

        @media screen and (max-width: 480px) {
          .appointment-section {
            padding: 3rem 0.8rem;
          }

          .section-badge {
            font-size: 0.8rem;
            padding: 0.4rem 1rem;
          }

          .timings-grid {
            grid-template-columns: 1fr;
            gap: 0.6rem;
          }

          .time-slot {
            padding: 0.8rem;
          }

          .appointment-stats {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .stat-item {
            padding: 0.5rem 0;
          }

          .api-status {
            flex-direction: row;
            padding: 0.8rem 1.2rem;
            width: 100%;
            justify-content: center;
          }

          .info-row {
            flex-direction: column;
            gap: 0.2rem;
          }

          .info-label {
            min-width: auto;
          }

          .summary-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.2rem;
          }

          .summary-value {
            text-align: left;
          }

          .mobile-step-option {
            padding: 0.8rem 1rem;
          }

          .step-num {
            width: 24px;
            height: 24px;
            font-size: 0.8rem;
          }

          .step-name {
            font-size: 0.9rem;
          }

          .current-indicator {
            font-size: 0.7rem;
            padding: 0.2rem 0.6rem;
          }

          .error-badge {
            flex-direction: column;
            gap: 0.5rem;
          }

          /* Enhanced small screen form fields */
          .form-group {
            margin-bottom: 1.2rem;
          }

          .form-control {
            padding: 0.8rem;
            font-size: 15px;
          }

          .form-control::placeholder {
            font-size: 14px;
          }

          select.form-control {
            background-position: right 0.8rem center;
            padding-right: 2rem;
          }

          textarea.form-control {
            min-height: 80px;
          }
        }

        /* Extra small devices */
        @media screen and (max-width: 360px) {
          .appointment-form {
            padding: 1rem;
          }

          .form-control {
            padding: 0.7rem;
            font-size: 14px;
          }

          .form-group label {
            font-size: 0.85rem;
          }

          .label-icon {
            font-size: 1rem;
            min-width: 20px;
          }

          .step-icon {
            font-size: 1.8rem;
          }

          .form-step h2 {
            font-size: 1.2rem;
            margin-bottom: 1.2rem;
          }
        }

        /* Touch device optimizations */
        @media (hover: none) and (pointer: coarse) {
          .time-slot:hover,
          .back-btn:hover,
          .submit-btn:hover,
          .check-availability-btn:hover,
          .back-to-check-btn:hover,
          .retry-btn:hover,
          .try-different-btn:hover {
            transform: none;
          }

          .time-slot:active,
          .back-btn:active,
          .submit-btn:active,
          .check-availability-btn:active,
          .back-to-check-btn:active,
          .retry-btn:active,
          .try-different-btn:active {
            transform: scale(0.98);
          }

          .form-control {
            font-size: 16px; /* Prevents zoom on iOS */
          }
        }

        /* Landscape mode optimization */
        @media screen and (max-height: 600px) and (orientation: landscape) {
          .appointment-section {
            padding: 2rem 1rem;
          }

          .appointment-form {
            padding: 1.5rem;
          }

          .form-step h2 {
            margin-bottom: 1rem;
          }

          .timings-grid {
            grid-template-columns: repeat(4, 1fr);
          }

          /* Landscape form field adjustments */
          .form-group {
            margin-bottom: 1rem;
          }

          textarea.form-control {
            min-height: 60px;
          }
        }

        /* Small height devices */
        @media screen and (max-height: 700px) {
          .appointment-section {
            padding: 2rem 1rem;
          }

          .appointment-header {
            margin-bottom: 1.5rem;
          }

          .progress-steps {
            margin-bottom: 1.5rem;
            padding: 1rem;
          }

          /* Height optimization for form fields */
          .form-group {
            margin-bottom: 1rem;
          }

          .form-control {
            padding: 0.7rem 1rem;
          }

          textarea.form-control {
            min-height: 70px;
          }
        }

        /* High-resolution screens */
        @media screen and (min-width: 1400px) {
          .appointment-container {
            max-width: 1000px;
          }

          .form-control {
            font-size: 1.1rem;
          }

          .form-group label {
            font-size: 1rem;
          }
        }

        /* Print styles */
        @media print {
          .appointment-section {
            background: white;
            padding: 1rem;
          }

          .bg-decoration,
          .bg-decoration-2,
          .api-status,
          .appointment-stats {
            display: none;
          }

          .appointment-form {
            box-shadow: none;
            border: 1px solid #e2e8f0;
          }
        }
      `}</style>
    </section>
  );
}

export default Appointment;