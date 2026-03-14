import React from 'react';
import { NavLink } from 'react-router-dom';
import { GraduationCap, Menu, X, Languages, Sun, Moon } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import translations from '../i18n/translations';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { lang, toggle } = useLang();
  const { theme, toggleTheme } = useTheme();
  const t = translations[lang].nav;

  const close = () => setIsOpen(false);

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <NavLink to="/" className="nav-logo" onClick={close}>
          <GraduationCap className="logo-icon" size={32} />
          <div className="logo-text">
            <span className="logo-title">SJS</span>
            <span className="logo-subtitle">{lang === 'en' ? 'Public School' : 'पब्लिक स्कूल'}</span>
          </div>
        </NavLink>

        <div className={`nav-links ${isOpen ? 'active' : ''}`}>
          <NavLink to="/" onClick={close} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>{t.home}</NavLink>
          <NavLink to="/about" onClick={close} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>{t.about}</NavLink>
          <NavLink to="/fees" onClick={close} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>{t.fees}</NavLink>
          <NavLink to="/teachers" onClick={close} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>{t.teachers}</NavLink>
          <NavLink to="/events" onClick={close} className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}>{t.events}</NavLink>
        </div>

        <div className="nav-right">
          <button className="theme-toggle-btn" onClick={toggleTheme} title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}>
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button className="lang-toggle-btn" onClick={toggle} title="Switch Language" aria-label="Switch Language">
            <Languages size={16} />
            <span className="lang-label">{lang === 'en' ? 'हिंदी' : 'English'}</span>
          </button>
          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
