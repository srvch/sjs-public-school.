import React from 'react';
import { Camera, Calendar, PlayCircle } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import translations from '../i18n/translations';
import './Events.css';

const GALLERY_SRCS = [
  { type: 'image', src: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=800&h=600' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=800&h=600' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1511629091441-ee46146481b6?auto=format&fit=crop&q=80&w=800&h=600' },
  { type: 'video', src: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800&h=600' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800&h=600' },
];

const Events = () => {
  const { lang } = useLang();
  const t = translations[lang].events;

  return (
    <div className="events-page animate-fade-in">
      <div className="container events-container">
        <div className="page-header-simple">
          <h2>{t.pageTitle}</h2>
          <div className="divider"></div>
          <p>{t.pageSubtitle}</p>
        </div>

        <div className="events-layout">
          <div className="upcoming-events">
            <h3 className="section-subtitle">
              <Calendar size={24} className="icon-accent" /> {t.upcomingTitle}
            </h3>
            <div className="event-list">
              {t.events.map((event, i) => {
                const dayPart = event.date.split(' ')[1]?.replace(',', '') || event.date.split(' ')[0];
                const monthPart = event.date.split(' ')[0].substring(0, 3);
                return (
                  <div key={i} className="event-card glass-panel">
                    <div className="event-date">
                      <span className="event-day">{dayPart}</span>
                      <span className="event-month">{monthPart}</span>
                    </div>
                    <div className="event-details">
                      <span className={`event-badge ${event.type.toLowerCase()}`}>{event.type}</span>
                      <h4>{event.title}</h4>
                      <p>{event.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="media-gallery">
            <h3 className="section-subtitle">
              <Camera size={24} className="icon-accent" /> {t.galleryTitle}
            </h3>
            <div className="gallery-grid">
              {GALLERY_SRCS.map((item, i) => (
                <div key={i} className="gallery-item glass-panel">
                  {item.type === 'image' ? (
                    <div className="gallery-img-wrapper">
                      <img src={item.src} alt={t.gallery[i]?.title} className="gallery-media" loading="lazy" />
                    </div>
                  ) : (
                    <div className="gallery-video-wrapper">
                      <video src={item.src} className="gallery-media" controls preload="metadata"></video>
                      <div className="video-overlay-icon"><PlayCircle size={48} /></div>
                    </div>
                  )}
                  <div className="gallery-caption">
                    <p>{t.gallery[i]?.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
