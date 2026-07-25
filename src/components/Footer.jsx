import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/logo-clean.png" alt="NorthPeak Digital Logo" className="footer-logo" loading="lazy" width="140" height="70" />
            <p className="footer-tagline">
              We Build Digital Experiences That Grow Your Business.
            </p>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>NAVIGATION</h4>
              <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#work">Our Work</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#contact">Get a Quote</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>SERVICES</h4>
              <ul>
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">Mobile App Development</a></li>
                <li><a href="#services">Software & Web Apps</a></li>
                <li><a href="#services">SEO & Google Ranking</a></li>
                <li><a href="#services">Growth & Sales Strategy</a></li>
                <li><a href="#services">Online Store & E-Commerce</a></li>
              </ul>
            </div>

        
          </div>
        </div>

        {/* Copyright & Back to Top at Very Bottom of Site */}
        <div className="footer-bottom-very-bottom">
          <div className="footer-copyright">
            <span>©  NORTHPEAK DIGITAL 
              — Built for Digital Heroes Training Task.</span>
          </div>

          <button onClick={scrollToTop} className="back-to-top-btn">
            <span>BACK TO TOP</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
