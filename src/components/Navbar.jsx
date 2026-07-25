import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="navbar">
      {/* Navbar Left: Foreground Logo */}
      <a href="#hero" className="nav-brand" onClick={handleLinkClick}>
        <img 
          src="/logo-foreground.png" 
          alt="NorthPeak Digital Logo" 
          className="nav-logo-only" 
        />
      </a>

      {/* Navbar Center Links inside Floating Pill Container (Includes 'get a quote' on Mobile inside the Menu) */}
      <ul className={`nav-links-pill ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <li><a href="#services" onClick={handleLinkClick}>services</a></li>
        <li><a href="#work" onClick={handleLinkClick}>work</a></li>
        <li><a href="#pricing" onClick={handleLinkClick}>pricing</a></li>
        <li><a href="#contact" onClick={handleLinkClick}>contact</a></li>
        {/* 'Get a Quote' link inside the Mobile Dropdown Menu */}
        <li className="mobile-cta-li">
          <a href="#quote" className="nav-cta mobile-cta-btn" onClick={handleLinkClick}>
            <span>get a quote</span>
            <ArrowUpRight size={16} strokeWidth={2.2} />
          </a>
        </li>
      </ul>

      {/* Navbar Right Actions (Desktop CTA & Mobile Hamburger Icon) */}
      <div className="nav-right-actions">
        {/* Desktop CTA (Hidden on Mobile <=768px) */}
        <a href="#quote" className="nav-cta desktop-cta-only">
          <span>get a quote</span>
          <ArrowUpRight size={16} strokeWidth={2.2} />
        </a>

        {/* Hamburger Menu Icon Button (Visible on Mobile <=768px / 360px) */}
        <button 
          className="hamburger-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={22} color="#ffffff" /> : <Menu size={22} color="#ffffff" />}
        </button>
      </div>
    </nav>
  );
}
