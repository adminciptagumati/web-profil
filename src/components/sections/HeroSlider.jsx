import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { villageInfo } from '../../data/villageData';
import './HeroSlider.css';

export default function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const slides = villageInfo.heroImages;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="hero-slider">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`slide-item ${index === currentIndex ? 'active' : ''}`}
          style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.7)), url(${slide.url})` }}
        >
          <div className="container hero-content">
            <span className="hero-badge">
              <ShieldCheck size={16} /> {villageInfo.status}
            </span>
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-subtitle">{slide.subtitle}</p>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button className="slider-btn prev" onClick={handlePrev} aria-label="Previous slide">
        <ChevronLeft size={28} />
      </button>
      <button className="slider-btn next" onClick={handleNext} aria-label="Next slide">
        <ChevronRight size={28} />
      </button>

      {/* Dots Indicator */}
      <div className="slider-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`dot ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
