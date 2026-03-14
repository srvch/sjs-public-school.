import React from 'react';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';
import teacher1Image from '../assets/teacher_1.png';
import './Teachers.css';

const PHOTOS = [
  teacher1Image,
  'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400',
  'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=400&h=400',
  'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&q=80&w=400&h=400',
  'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=400&h=400',
];

const Teachers = () => {
  const { lang } = useLang();
  const t = translations[lang].teachers;

  return (
    <div className="teachers-page animate-fade-in">
      <div className="container teachers-container">
        <div className="page-header-simple">
          <h2>{t.pageTitle}</h2>
          <div className="divider"></div>
          <p>{t.pageSubtitle}</p>
        </div>

        <div className="faculty-grid">
          {t.faculty.map((faculty, i) => (
            <div key={i} className="faculty-card glass-panel">
              <div className="faculty-image-container">
                <img src={PHOTOS[i]} alt={faculty.name} className="faculty-image" />
                <div className="faculty-subject-tag">{faculty.subject}</div>
              </div>
              <div className="faculty-info">
                <h3 className="faculty-name">{faculty.name}</h3>
                <div className="faculty-creds">
                  <span><strong>{t.qualLabel}</strong> {faculty.qualification}</span>
                  <span><strong>{t.expLabel}</strong> {faculty.experience}</span>
                </div>
                <p className="faculty-bio">"{faculty.bio}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teachers;
