import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../../data/navigation';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const toggle = () => {
    if (!isMobileMenuOpen) window.scrollTo({ top: 0, behavior: 'instant' });
    setIsMobileMenuOpen(prev => !prev);
  };
  const close = () => setIsMobileMenuOpen(false);

  return (
    <nav
      className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}
      id="navbar"
      role="navigation"
      aria-label="Navegación principal"
    >
      <div className="container navbar-content">
        <Link to="/" className="navbar-brand" aria-label="Ir al inicio" onClick={close}>
          <div className="navbar-brand-text">
            <span className="navbar-brand-name">Morales & Asociados</span>
            <span className="navbar-brand-subtitle">Estudio Contable</span>
          </div>
        </Link>

        <ul className="navbar-links" role="menubar">
          {NAV_LINKS.map(({ path, label }) => (
            <li key={path} role="none">
              <Link
                to={path}
                className={`navbar-link ${location.pathname === path ? 'navbar-link-active' : ''}`}
                role="menuitem"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className={`navbar-toggle ${isMobileMenuOpen ? 'navbar-toggle-open' : ''}`}
          onClick={toggle}
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMobileMenuOpen}
        >
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
        </button>
      </div>

      <div
        className={`mobile-menu ${isMobileMenuOpen ? 'mobile-menu-open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <nav className="mobile-menu-nav">
          {NAV_LINKS.map(({ path, label }, i) => (
            <Link
              key={path}
              to={path}
              className={`mobile-menu-link ${location.pathname === path ? 'mobile-menu-link-active' : ''}`}
              onClick={close}
              style={{ '--i': i }}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </nav>
  );
}
