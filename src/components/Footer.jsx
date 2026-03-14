import React from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';
import './Footer.css';

const Footer = () => {
  const { lang } = useLang();
  const t = translations[lang].footer;

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section">
          <h3 className="footer-logo">SJS {lang === 'en' ? 'Public School' : 'पब्लिक स्कूल'}</h3>
          <p className="footer-desc">{t.tagline}</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">{t.quickLinks}</h4>
          <ul className="footer-links">
            <li><a href="/about">{t.about}</a></li>
            <li><a href="/fees">{t.admissions}</a></li>
            <li><a href="/teachers">{t.faculty}</a></li>
            <li><a href="/events">{t.gallery}</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">{t.contact}</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>{translations[lang].home.address}</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <span>+91 98765 43210</span>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <span>admissions@sjspublicschool.edu.in</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} {t.copy}</p>
      </div>
    </footer>
  );
};

export default Footer;
