import React, { useState } from 'react';
import './Counseling.css';

const Counseling = () => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const counselingPackages = [
    {
      id: 1,
      name: "Basic Career Guidance",
      price: 49,
      duration: "1 hour",
      features: [
        "Career assessment test",
        "Basic career path recommendations",
        "General guidance session",
        "Email follow-up"
      ],
      popular: false
    },
    {
      id: 2,
      name: "Professional Career Counseling",
      price: 99,
      duration: "2 hours",
      features: [
        "Detailed career assessment",
        "Personalized career roadmap",
        "Resume review",
        "Interview preparation tips",
        "2 follow-up sessions"
      ],
      popular: true
    },
    {
      id: 3,
      name: "Premium Career Transformation",
      price: 199,
      duration: "4 hours",
      features: [
        "Comprehensive career assessment",
        "Custom career transformation plan",
        "Unlimited sessions for 1 month",
        "LinkedIn profile optimization",
        "Job search strategy",
        "Career coaching sessions"
      ],
      popular: false
    }
  ];

  const counselors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialization: "Career Psychology",
      experience: "10+ years",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300",
      bio: "Expert in career transitions and professional development"
    },
    {
      id: 2,
      name: "Michael Chen",
      specialization: "Tech Industry",
      experience: "8+ years",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300",
      bio: "Former tech recruiter specializing in IT careers"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      specialization: "Student Counseling",
      experience: "6+ years",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300",
      bio: "Focuses on helping students choose the right career path"
    }
  ];

  const handlePackageSelect = (packageId) => {
    setSelectedPackage(packageId);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedPackage) {
      alert('Please select a counseling package');
      return;
    }
    alert(`Thank you for booking a counseling session! We will contact you at ${formData.email} within 24 hours.`);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
    setSelectedPackage(null);
  };

  return (
    <div className="counseling-page">
      {/* Hero Section */}
      <section className="counseling-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Professional Career Counseling</h1>
            <p>Get expert guidance from certified career counselors to make informed decisions about your professional future</p>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="packages-section">
        <div className="container">
          <h2>Choose Your Counseling Package</h2>
          <p className="section-subtitle">Select the package that best fits your career guidance needs</p>
          
          <div className="packages-grid">
            {counselingPackages.map(pkg => (
              <div 
                key={pkg.id} 
                className={`package-card ${pkg.popular ? 'popular' : ''} ${selectedPackage === pkg.id ? 'selected' : ''}`}
                onClick={() => handlePackageSelect(pkg.id)}
              >
                {pkg.popular && <div className="popular-badge">Most Popular</div>}
                <h3>{pkg.name}</h3>
                <div className="package-price">${pkg.price}</div>
                <div className="package-duration">{pkg.duration}</div>
                <ul className="package-features">
                  {pkg.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <button className="btn btn-primary">Select Package</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Counselors Section */}
      <section className="counselors-section">
        <div className="container">
          <h2>Meet Our Expert Counselors</h2>
          <p className="section-subtitle">Certified professionals with years of experience</p>
          
          <div className="counselors-grid">
            {counselors.map(counselor => (
              <div key={counselor.id} className="counselor-card">
                <div className="counselor-image">
                  <img src={counselor.image} alt={counselor.name} />
                </div>
                <div className="counselor-info">
                  <h3>{counselor.name}</h3>
                  <p className="specialization">{counselor.specialization}</p>
                  <p className="experience">Experience: {counselor.experience}</p>
                  <div className="rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-value">{counselor.rating}</span>
                  </div>
                  <p className="bio">{counselor.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="booking-section">
        <div className="container">
          <div className="booking-form-container">
            <div className="form-content">
              <h2>Book Your Session</h2>
              <p>Fill out the form below and our team will contact you to schedule your counseling session</p>
              
              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                    />
                  </div>
                  <div className="form-group">
                    <label>Selected Package</label>
                    <div className="selected-package-display">
                      {selectedPackage ? 
                        counselingPackages.find(pkg => pkg.id === selectedPackage)?.name : 
                        'No package selected'
                      }
                    </div>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Additional Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your career goals or any specific concerns..."
                    rows="4"
                  />
                </div>
                
                <button type="submit" className="btn btn-primary btn-large">
                  Book Counseling Session
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Counseling;