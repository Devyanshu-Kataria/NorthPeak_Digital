import React, { useState } from 'react';
import { Award, Globe, HeartHandshake, Layers, Quote, ArrowLeft, ArrowRight } from 'lucide-react';

export default function WorkSection() {
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  const stats = [
    {
      number: '120+',
      label: 'Projects Completed',
      detail: 'Websites, stores & mobile apps',
      icon: <Layers size={22} color="#111111" />
    },
    {
      number: '98%',
      label: 'Client Retention',
      detail: 'Long-term ongoing relationships',
      icon: <HeartHandshake size={22} color="#111111" />
    },
    {
      number: '4.9/5',
      label: 'Average Rating',
      detail: 'High client satisfaction score',
      icon: <Award size={22} color="#111111" />
    },
    {
      number: '40+',
      label: 'Countries Served',
      detail: 'Global clients & businesses',
      icon: <Globe size={22} color="#111111" />
    }
  ];

  const testimonials = [
    {
      id: 1,
      quote: "NorthPeak rebuilt our Shopify store in 3 weeks and our conversion rate jumped 34%. Best agency decision we made this year.",
      initials: "SM",
      name: "Sarah Mitchell",
      role: "Founder"
    },
    {
      id: 2,
      quote: "They don't just build websites — they think like growth partners. Our organic traffic tripled in 4 months.",
      initials: "DK",
      name: "Devyanshu Kataria",
      role: "CEO"
    },
    {
      id: 3,
      quote: "Communication was fast, the work was clean, and they actually hit every deadline. Rare combination.",
      initials: "PN",
      name: "Priya Nair",
      role: "Operations Lead"
    },
    {
      id: 4,
      quote: "We'd been through two agencies before NorthPeak. They shipped in five weeks and our checkout completion jumped 31% in the first month. I was honestly a bit shocked it actually worked that fast.",
      initials: "DR",
      name: "Dana Reyes",
      role: "Head of Ecommerce"
    },
    {
      id: 5,
      quote: "Our old site was embarrassingly slow — 8-second load on mobile. NorthPeak got us to 0.4s. The Lighthouse score went from 41 to 96. I use it as a flex in every investor deck now.",
      initials: "MT",
      name: "Marcus Theil",
      role: "Co-Founder"
    },
    {
      id: 6,
      quote: "The thing I didn't expect was how much the accessibility work mattered. We had a customer email us to say it was the first outdoor gear site she'd been able to navigate with a screen reader. That stuck with me.",
      initials: "PN",
      name: "Priya Nomura",
      role: "Brand Director"
    }
  ];

  const totalTestimonials = testimonials.length;

  // Calculate 3 active visible testimonials for desktop carousel
  const prevIdx = (activeTestimonialIndex - 1 + totalTestimonials) % totalTestimonials;
  const nextIdx = (activeTestimonialIndex + 1) % totalTestimonials;

  const visibleTestimonials = [
    testimonials[prevIdx],
    testimonials[activeTestimonialIndex],
    testimonials[nextIdx]
  ];

  const handlePrevTestimonial = () => {
    setActiveTestimonialIndex((prev) => (prev - 1 + totalTestimonials) % totalTestimonials);
  };

  const handleNextTestimonial = () => {
    setActiveTestimonialIndex((prev) => (prev + 1) % totalTestimonials);
  };

  return (
    <section className="stats-section-standalone" id="work">
      <div className="stats-standalone-container">
        {/* 1. Header Bar */}
        <div className="stats-header-bar-centered">
          <span className="stats-tag-badge">[ OUR IMPACT & NUMBERS ]</span>
          <h2 className="stats-title-text" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>Proven Results & Client Trust</h2>
        </div>

        {/* 2. 4 Stat Cards */}
        <div className="stats-cards-grid-standalone" style={{ marginBottom: '50px' }}>
          {stats.map((st, idx) => (
            <div key={idx} className="stat-card-standalone-item">
              <div className="stat-card-top-row">
                <div className="stat-icon-wrapper">{st.icon}</div>
              </div>
              <div className="stat-number-text">{st.number}</div>
              <div className="stat-label-text">{st.label}</div>
              <p className="stat-detail-text">{st.detail}</p>
            </div>
          ))}
        </div>

        {/* 3. Client Testimonials Section */}
        <div className="work-testimonials-block">
          <div className="testimonials-top-bar-centered">
            <div>
              <span className="stats-tag-badge">[ CLIENT FEEDBACK ]</span>
              <h3 className="stats-title-text" style={{ fontSize: '1.6rem' }}>What Founders Say</h3>
            </div>

            {/* Carousel Arrow Controls (Desktop Only >768px) */}
            <div className="carousel-controls-centered desktop-only-controls" style={{ marginTop: '14px' }}>
              <button 
                onClick={handlePrevTestimonial} 
                className="carousel-arrow-btn-offwhite"
                aria-label="Previous testimonial"
              >
                <ArrowLeft size={18} />
              </button>
              <button 
                onClick={handleNextTestimonial} 
                className="carousel-arrow-btn-offwhite"
                aria-label="Next testimonial"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Desktop Testimonials View (Carousel) */}
          <div className="testimonials-desktop-view">
            <div className="testimonials-grid-compact">
              {visibleTestimonials.map((t, idx) => (
                <div key={`${t.id}-${idx}`} className="testimonial-card-compact">
                  <div className="testimonial-card-top" style={{ justifyContent: 'flex-end', marginBottom: '12px' }}>
                    <Quote size={20} color="#9ca3af" />
                  </div>
                  <p className="testimonial-quote-text-compact">"{t.quote}"</p>
                  <div className="testimonial-author-row">
                    <div className="testimonial-avatar-compact">
                      {t.initials}
                    </div>
                    <div className="testimonial-author-info">
                      <h4 className="testimonial-author-name-compact">{t.name}</h4>
                      <p className="testimonial-author-role-compact">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Testimonials View (<=768px / 360px): Clean Stack */}
          <div className="testimonials-mobile-view">
            <div className="testimonials-mobile-stack">
              {testimonials.map((t) => (
                <div key={t.id} className="testimonial-card-compact mobile-testimonial-clean">
                  <div className="testimonial-card-top" style={{ justifyContent: 'flex-end', marginBottom: '8px' }}>
                    <Quote size={18} color="#9ca3af" />
                  </div>
                  <p className="testimonial-quote-text-compact">"{t.quote}"</p>
                  <div className="testimonial-author-row">
                    <div className="testimonial-avatar-compact">
                      {t.initials}
                    </div>
                    <div className="testimonial-author-info">
                      <h4 className="testimonial-author-name-compact">{t.name}</h4>
                      <p className="testimonial-author-role-compact">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
