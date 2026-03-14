import React from 'react';
import { BookOpen, Target, Award } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';
import aboutImage from '../assets/about_us_hero.png';
import './About.css';

const About = () => {
  const { lang } = useLang();
  const t = translations[lang].about;

  return (
    <div className="about-page animate-fade-in">
      <div className="page-header" style={{ backgroundImage: `linear-gradient(rgba(30, 58, 138, 0.8), rgba(30, 58, 138, 0.9)), url(${aboutImage})` }}>
        <div className="container">
          <h1 className="page-title">{t.pageTitle}</h1>
          <p className="page-subtitle">{t.pageSubtitle}</p>
        </div>
      </div>

      <div className="container about-container">
        <section className="about-section history-section">
          <div className="history-text">
            <h2>{t.historyHeading}</h2>
            <div className="divider-left"></div>
            <p>{t.history1}</p>
            <p>{t.history2}</p>
            <p>{t.history3}</p>
          </div>
          <div className="history-image-wrapper glass-panel">
            <img src={aboutImage} alt="School Library" className="history-image" />
          </div>
        </section>

        <section className="mission-vision-section">
          <div className="cards-grid">
            <div className="info-card glass-panel">
              <div className="card-icon"><Target size={40} /></div>
              <h3>{t.missionTitle}</h3>
              <p>{t.missionDesc}</p>
            </div>
            <div className="info-card glass-panel">
              <div className="card-icon"><BookOpen size={40} /></div>
              <h3>{t.visionTitle}</h3>
              <p>{t.visionDesc}</p>
            </div>
            <div className="info-card glass-panel">
              <div className="card-icon"><Award size={40} /></div>
              <h3>{t.valuesTitle}</h3>
              <ul className="values-list">
                {t.values.map((v, i) => {
                  const [label, desc] = v.split(':');
                  return <li key={i}><strong>{label}:</strong>{desc}</li>;
                })}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
