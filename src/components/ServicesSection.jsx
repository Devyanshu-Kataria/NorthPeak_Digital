import React, { useState } from 'react';
import { 
  Code, 
  Smartphone, 
  Terminal, 
  Search, 
  TrendingUp, 
  ShoppingBag, 
  ArrowLeft, 
  ArrowRight, 
  ArrowUpRight, 
  ChevronDown, 
  ChevronUp 
} from 'lucide-react';

export default function ServicesSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const services = [
    {
      id: '01',
      title: 'Web Development',
      icon: <Code size={26} className="service-icon" />,
      desc: 'Fast, modern, and responsive websites designed to showcase your brand and look great on all devices.',
      features: ['Custom Website Design', 'Fast Page Load Speed', 'Mobile & Tablet Ready', 'Easy Content Setup']
    },
    {
      id: '02',
      title: 'Mobile App Development',
      icon: <Smartphone size={26} className="service-icon" />,
      desc: 'Easy-to-use mobile applications for Android and iPhone built with smooth user navigation.',
      features: ['Android & iOS Apps', 'User-Friendly Interface', 'Push Notifications', 'Fast & Secure']
    },
    {
      id: '03',
      title: 'Software & Web Apps',
      icon: <Terminal size={26} className="service-icon" />,
      desc: 'Custom web software and tools designed to simplify and automate your everyday business operations.',
      features: ['Custom Business Tools', 'Secure Database Setup', 'User Login Systems', 'Reliable Performance']
    },
    {
      id: '04',
      title: 'SEO & Google Ranking',
      icon: <Search size={26} className="service-icon" />,
      desc: 'Optimizing your website so more potential customers can easily find your business on Google search.',
      features: ['Google Search Setup', 'Keyword Optimization', 'Competitor Research', 'Monthly Growth Reports']
    },
    {
      id: '05',
      title: 'Growth & Sales Strategy',
      icon: <TrendingUp size={26} className="service-icon" />,
      desc: 'Helping you turn website visitors into paying customers with clear design and smart marketing.',
      features: ['Website Traffic Analytics', 'Higher Customer Conversions', 'User Journey Design', 'Ongoing Growth Support']
    },
    {
      id: '06',
      title: 'Online Store & E-Commerce',
      icon: <ShoppingBag size={26} className="service-icon" />,
      desc: 'Building high-converting online stores with easy product browsing and secure payment checkout.',
      features: ['Shopify Store Setup', 'Easy Payment Gateway', 'Product Catalog Setup', 'Sub-second Checkout']
    }
  ];

  const total = services.length;

  // Calculate 3 active cards for desktop carousel
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const sliderThreeCards = [
    { ...services[prevIndex], isCenter: false, indexPos: prevIndex },
    { ...services[activeIndex], isCenter: true, indexPos: activeIndex },
    { ...services[nextIndex], isCenter: false, indexPos: nextIndex }
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="section-container services-offwhite-theme" id="services">
      {/* Section Header */}
      <div className="section-header-centered">
        <span className="section-tag-offwhite">[ SERVICES ]</span>
        <h2 className="section-title-offwhite">What We Build</h2>
        <p className="section-subtitle-offwhite">
          Simple, effective digital solutions designed to help your business grow online.
        </p>

        {/* Carousel Arrow Controls (Shown ONLY on Desktop >768px when NOT expanded) */}
        {!isExpanded && (
          <div className="carousel-controls-centered desktop-only-controls">
            <button 
              onClick={handlePrev}
              className="carousel-arrow-btn-offwhite"
              aria-label="Previous service card"
            >
              <ArrowLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              className="carousel-arrow-btn-offwhite"
              aria-label="Next service card"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      {/* 1. DESKTOP VIEW (>768px): Interactive 3-Card Focus Carousel */}
      <div className="services-desktop-view">
        <div className={`services-container ${isExpanded ? 'compact-centered-grid' : 'only-3-cards-viewport'}`}>
          {isExpanded ? (
            services.map((s) => (
              <div key={s.id} className="service-card-item-offwhite focused">
                <div className="service-card-top">
                  <div className="service-icon-box-offwhite">{s.icon}</div>
                  <span className="service-id-offwhite">{s.id}</span>
                </div>
                <h3 className="service-title-offwhite">{s.title}</h3>
                <p className="service-desc-offwhite">{s.desc}</p>
                <ul className="service-features-offwhite">
                  {s.features.map((feat, i) => (
                    <li key={i}>
                      <span className="feature-dot-offwhite"></span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="service-btn-offwhite">
                  <span>get a quote</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            ))
          ) : (
            sliderThreeCards.map((s) => (
              <div 
                key={s.id} 
                onClick={() => setActiveIndex(s.indexPos)}
                className={`service-card-item-offwhite ${s.isCenter ? 'focused' : 'blurred'}`}
              >
                <div className="service-card-top">
                  <div className="service-icon-box-offwhite">{s.icon}</div>
                  <span className="service-id-offwhite">{s.id}</span>
                </div>
                <h3 className="service-title-offwhite">{s.title}</h3>
                <p className="service-desc-offwhite">{s.desc}</p>
                <ul className="service-features-offwhite">
                  {s.features.map((feat, i) => (
                    <li key={i}>
                      <span className="feature-dot-offwhite"></span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="service-btn-offwhite">
                  <span>get a quote</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            ))
          )}
        </div>

        {/* View More Button (Desktop Only) */}
        <div className="view-more-wrapper">
          <button 
            onClick={() => setIsExpanded(!isExpanded)} 
            className="view-more-btn-offwhite"
          >
            <span>{isExpanded ? 'Show Less Services' : 'View More Services'}</span>
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      {/* 2. MOBILE & TABLET VIEW (<=768px / 360px): Clean Vertical Stack (No arrows, no blurs) */}
      <div className="services-mobile-view">
        {services.map((s) => (
          <div key={s.id} className="service-card-item-offwhite mobile-card-clean">
            <div className="service-card-top">
              <div className="service-icon-box-offwhite">{s.icon}</div>
              <span className="service-id-offwhite">{s.id}</span>
            </div>
            <h3 className="service-title-offwhite">{s.title}</h3>
            <p className="service-desc-offwhite">{s.desc}</p>
            <ul className="service-features-offwhite">
              {s.features.map((feat, i) => (
                <li key={i}>
                  <span className="feature-dot-offwhite"></span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" className="service-btn-offwhite">
              <span>get a quote</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
