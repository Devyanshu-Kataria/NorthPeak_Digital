import React from 'react';
import Navbar from './Navbar';
import { ArrowUpRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="viewport-frame">
      {/* Hero Background — WebP with JPG fallback, mobile-optimized source */}
      <picture>
        <source
          srcSet="/hero-landscape-mobile.webp"
          media="(max-width: 820px)"
          type="image/webp"
        />
        <source
          srcSet="/hero-landscape.webp"
          type="image/webp"
        />
        <img
          src="/hero-landscape.jpg"
          alt="NorthPeak Digital hero background"
          className="hero-fullscreen-bg"
          fetchpriority="high"
          decoding="sync"
          width="1920"
          height="1080"
        />
      </picture>

      {/* Soft Contrast Overlay */}
      <div className="hero-overlay" aria-hidden="true"></div>

      {/* Top Navbar */}
      <Navbar />

      {/* Hero Content Section */}
      <main className="hero-section" id="hero">
        <div className="hero-center-content">
          {/* 1. Main Title Header */}
          <h1 className="hero-main-heading">
            NorthPeak Digital
          </h1>

          {/* 2. Slogan directly under NorthPeak Digital */}
          <p className="hero-slogan">
            We Build Digital Experiences That Grow Your Business
          </p>

          {/* 3. Subtext Paragraph */}
          <p className="hero-subtext-para">
            NorthPeak Digital helps ambitious brands launch faster, rank higher, and convert better — through design, development, and marketing that actually works.
          </p>

          {/* 4. Action Buttons */}
          <div className="hero-btn-group">
            <a href="#contact" className="btn-primary" style={{ padding: '16px 36px', fontSize: '1.05rem' }}>
              <span>get a quote</span>
              <ArrowUpRight size={20} />
            </a>
            <a href="#services" className="btn-secondary" style={{ padding: '16px 32px', fontSize: '1.05rem' }}>
              <span>our services</span>
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
