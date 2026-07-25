import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectTypes = [
    'Web Development',
    'Mobile App Development',
    'Software & Web Apps',
    'SEO & Google Ranking',
    'Growth & Sales Strategy',
    'Online Store & E-Commerce'
  ];

  const budgetRanges = [
    '₹50,000 - ₹1,00,000',
    '₹1,00,000 - ₹2,50,000',
    '₹2,50,000 - ₹5,00,000',
    '₹5,00,000+'
  ];

  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your full name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address (e.g. name@company.com).';
    }

    // Project Type validation
    if (!formData.projectType) {
      newErrors.projectType = 'Please select a service type.';
    }

    // Budget validation
    if (!formData.budget) {
      newErrors.budget = 'Please select your estimated budget range.';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your project.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Project details must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error for that field as user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);

      // Simulate API submit delay
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          projectType: '',
          budget: '',
          message: ''
        });
        setErrors({});
      }, 800);
    }
  };

  return (
    <section className="section-container contact-grey-theme" id="contact">
      <div id="quote" style={{ position: 'relative', top: '-60px' }}></div>
      <div className="contact-standalone-container">
        {/* Header */}
        <div className="section-header-centered" style={{ marginBottom: '48px' }}>
          <span className="stats-tag-badge">[ GET A QUOTE ]</span>
          <h2 className="stats-title-text" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>Let's Build Something Great Together</h2>
          <p style={{ color: '#4b5563', fontSize: '1.1rem', marginTop: '12px', maxWidth: '680px', marginInLine: 'auto' }}>
            Fill out the form below to receive a custom project estimate and proposal within 24 hours.
          </p>
        </div>

        <div className="contact-grid-layout">
          {/* Left Column: Contact Info & Agency Details */}
          <div className="contact-info-card-light">
            <h3 className="contact-info-title">Direct Contact Info</h3>
            <p className="contact-info-desc">
              Have a project in mind or want to consult on digital growth? Reach out directly to our engineering team.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="contact-icon-bubble">
                  <Mail size={20} color="#111111" />
                </div>
                <div>
                  <span className="contact-detail-label">Email Us</span>
                  <a href="mailto:northpeakdigital" className="contact-detail-value">
                    northpeakdigital
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-bubble">
                  <Phone size={20} color="#111111" />
                </div>
                <div>
                  <span className="contact-detail-label">Call / WhatsApp</span>
                  <a href="tel:+919999999999" className="contact-detail-value">
                    +91 99999 99999
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-bubble">
                  <MapPin size={20} color="#111111" />
                </div>
                <div>
                  <span className="contact-detail-label">Global Presence</span>
                  <span className="contact-detail-value">
                    Online Remote Team (Worldwide)
                  </span>
                </div>
              </div>
            </div>

            <div className="contact-guarantee-box">
              <span className="guarantee-badge">✓ 24-Hour Response Guarantee</span>
              <p className="guarantee-text">
                We review every project inquiry thoroughly and respond with clear next steps and timelines.
              </p>
            </div>
          </div>

          {/* Right Column: Contact & Quote Form with Client-Side Validation */}
          <div className="contact-form-card-light">
            {isSubmitted ? (
              <div className="form-success-banner">
                <CheckCircle2 size={48} color="#059669" />
                <h4 className="success-banner-title">Quote Request Received!</h4>
                <p className="success-banner-text">
                  Thank you! Your inquiry has been sent successfully. Our team will review your requirements and reply within 24 hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="btn-send-quote-light"
                  style={{ marginTop: '20px', width: 'auto', padding: '12px 28px' }}
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="quote-form-element">
                <h3 className="form-heading-text">Request a Project Quote</h3>

                {/* 1. Full Name */}
                <div className="form-field-group">
                  <label htmlFor="name" className="form-label-text">
                    Your Name <span className="required-star">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`form-input-light ${errors.name ? 'input-error' : ''}`}
                  />
                  {errors.name && (
                    <div className="form-error-msg">
                      <AlertCircle size={14} />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                {/* 2. Email Address */}
                <div className="form-field-group">
                  <label htmlFor="email" className="form-label-text">
                    Email Address <span className="required-star">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className={`form-input-light ${errors.email ? 'input-error' : ''}`}
                  />
                  {errors.email && (
                    <div className="form-error-msg">
                      <AlertCircle size={14} />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* 3. Project Type & Budget Grid */}
                <div className="form-row-2col">
                  <div className="form-field-group">
                    <label htmlFor="projectType" className="form-label-text">
                      Service Needed <span className="required-star">*</span>
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className={`form-select-light ${errors.projectType ? 'input-error' : ''}`}
                    >
                      <option value="">Select Service...</option>
                      {projectTypes.map((type, idx) => (
                        <option key={idx} value={type}>{type}</option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <div className="form-error-msg">
                        <AlertCircle size={14} />
                        <span>{errors.projectType}</span>
                      </div>
                    )}
                  </div>

                  <div className="form-field-group">
                    <label htmlFor="budget" className="form-label-text">
                      Estimated Budget <span className="required-star">*</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className={`form-select-light ${errors.budget ? 'input-error' : ''}`}
                    >
                      <option value="">Select Budget...</option>
                      {budgetRanges.map((b, idx) => (
                        <option key={idx} value={b}>{b}</option>
                      ))}
                    </select>
                    {errors.budget && (
                      <div className="form-error-msg">
                        <AlertCircle size={14} />
                        <span>{errors.budget}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* 4. Message / Project Details */}
                <div className="form-field-group">
                  <label htmlFor="message" className="form-label-text">
                    Project Details <span className="required-star">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project, goals, and desired launch timeline..."
                    className={`form-textarea-light ${errors.message ? 'input-error' : ''}`}
                  />
                  {errors.message && (
                    <div className="form-error-msg">
                      <AlertCircle size={14} />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-send-quote-light"
                >
                  <span>{isSubmitting ? 'Sending Request...' : 'Send Quote Request'}</span>
                  <Send size={18} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
