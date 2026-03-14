import React, { useState, useEffect } from 'react';
import { ArrowRight, MapPin, Phone, Mail, ChevronLeft, ChevronRight, Shield, Bus, BookOpenCheck, GraduationCap, FlowerIcon, Cctv, Clock, Trophy, Sparkles, CalendarCheck2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';
import schoolHero1 from '../assets/school_hero_1.png';
import schoolHero2 from '../assets/school_hero_2.png';
import principalImage from '../assets/principal.png';
import './Home.css';

const FACILITY_ICONS = [
  <Cctv size={36} />,
  <GraduationCap size={36} />,
  <Bus size={36} />,
  <Clock size={36} />,
  <FlowerIcon size={36} />,
  <BookOpenCheck size={36} />,
  <Shield size={36} />,
  <Trophy size={36} />,
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { lang } = useLang();
  const t = translations[lang].home;

  const slides = [
    { image: schoolHero1, alt: 'SJS Public School Campus', title: t.slide1Title, subtitle: t.slide1Sub },
    { image: schoolHero2, alt: 'Students learning', title: t.slide2Title, subtitle: t.slide2Sub },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);

  const waLink = `https://wa.me/919876543210?text=${encodeURIComponent(
    lang === 'en'
      ? 'Hello, I would like to enquire about admissions at SJS Public School.'
      : 'नमस्ते, मैं SJS पब्लिक स्कूल में प्रवेश के बारे में जानकारी लेना चाहता/चाहती हूँ।'
  )}`;

  return (
    <div className="home-page animate-fade-in">

      {/* ── Admissions Ticker Banner ── */}
      <div className="admission-ticker-bar">
        <div className="ticker-badge">
          <Sparkles size={14} /> {t.tickerBadge}
        </div>
        <div className="ticker-track">
          <span className="ticker-text">
            {t.ticker} &nbsp;|&nbsp; {t.ticker} &nbsp;|&nbsp;
          </span>
        </div>
        <a href="/fees" className="ticker-cta-btn">{t.applyNow}</a>
      </div>

      {/* ── Hero Slider ── */}
      <section className="hero-section">
        <div className="hero-slider">
          {slides.map((slide, index) => (
            <div key={index} className={`slide ${index === currentSlide ? 'active' : ''}`}>
              <img src={slide.image} alt={slide.alt} className="slide-image" />
              <div className="slide-overlay">
                <div className="container slide-content">
                  <h1 className="slide-title">{slide.title}</h1>
                  <p className="slide-subtitle">{slide.subtitle}</p>
                  <div className="hero-btns">
                    <Link to="/about" className="btn btn-primary hero-btn">
                      {t.discoverMore} <ArrowRight size={20} />
                    </Link>
                    <Link to="/fees" className="btn btn-secondary hero-btn">
                      {t.admissionsFees}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="slider-btn prev" onClick={prevSlide} aria-label="Previous Slide"><ChevronLeft size={32} /></button>
        <button className="slider-btn next" onClick={nextSlide} aria-label="Next Slide"><ChevronRight size={32} /></button>
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button key={index} className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)} aria-label={`Slide ${index + 1}`} />
          ))}
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="stats-bar">
        {t.stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* ── About Snippet ── */}
      <section className="about-snippet container">
        <div className="snippet-text">
          <h2>{t.whyTitle}</h2>
          <div className="divider-left"></div>
          <p>{t.whyDesc}</p>
          <Link to="/about" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
            {t.ourStory} <ArrowRight size={18} style={{ marginLeft: '6px' }} />
          </Link>
        </div>
        <div className="snippet-highlights">
          {t.pills.map((pill, i) => <div key={i} className="highlight-pill">{pill}</div>)}
        </div>
      </section>

      {/* ── Admissions Open CTA Banner ── */}
      <section className="admissions-cta-section">
        <div className="admissions-cta-glow"></div>
        <div className="container admissions-cta-inner">
          <div className="admissions-cta-text">
            <div className="admissions-badge-large">
              <CalendarCheck2 size={20} /> {t.ctaBadge}
            </div>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaDesc}</p>
            <ul className="admission-checklist">
              {t.ctaList.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
          <div className="admissions-cta-actions">
            <div className="deadline-box">
              <span className="deadline-label">{t.deadlineLabel}</span>
              <span className="deadline-date">{t.deadlineDate}</span>
            </div>
            <a href="/fees" className="btn btn-secondary cta-apply-btn">
              {t.viewFees} <ArrowRight size={18} />
            </a>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-outline-white cta-wa-btn">
              {t.waEnquiry}
            </a>
          </div>
        </div>
      </section>

      {/* ── Facilities Section ── */}
      <section className="facilities-section">
        <div className="container">
          <div className="section-header">
            <h2>{t.facilitiesTitle}</h2>
            <div className="divider"></div>
            <p className="section-desc">{t.facilitiesDesc}</p>
          </div>
          <div className="facilities-grid">
            {t.facilities.map((facility, index) => (
              <div key={index} className="facility-card">
                <div className="facility-icon">{FACILITY_ICONS[index]}</div>
                <h3 className="facility-title">{facility.title}</h3>
                <p className="facility-desc">{facility.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Principal's Desk ── */}
      <section className="principal-section container">
        <div className="section-header">
          <h2>{t.principalHeading}</h2>
          <div className="divider"></div>
        </div>
        <div className="principal-content glass-panel">
          <div className="principal-image-wrapper">
            <img src={principalImage} alt="Principal" className="principal-image" />
          </div>
          <div className="principal-text">
            <h3>{t.principalName}</h3>
            <span className="principal-title">{t.principalTitle}</span>
            <p>{t.principalMsg1}</p>
            <p>{t.principalMsg2}</p>
          </div>
        </div>
      </section>

      {/* ── Contact Section ── */}
      <section className="contact-section">
        <div className="container contact-container">
          <div className="contact-info">
            <h2>{t.contactHeading}</h2>
            <div className="divider" style={{ margin: '0 0 1.5rem 0' }}></div>
            <p className="contact-intro">{t.contactDesc}</p>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon-wrapper"><MapPin size={24} /></div>
                <div><h4>{t.visitUs}</h4><p>{t.address}</p></div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrapper"><Phone size={24} /></div>
                <div><h4>{t.callUs}</h4><p>+91 98765 43210</p><p>+91 91234 56789</p></div>
              </div>
              <div className="contact-item">
                <div className="contact-icon-wrapper"><Mail size={24} /></div>
                <div><h4>{t.emailUs}</h4><p>admissions@sjspublicschool.edu.in</p></div>
              </div>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3536.335!2d77.9425!3d27.7078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39749e3b3d5a8241%3A0xfed0b7f31e907583!2sS.J.S%20Public%20School%20Iglas!5e0!3m2!1sen!2sin!4v1710440000000!5m2!1sen!2sin"
              width="100%" height="100%"
              style={{ border: 0, borderRadius: 'var(--border-radius-lg)', minHeight: '400px' }}
              allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps Location"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
