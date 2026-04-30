import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BUSINESS } from '../../data/config';
import { NAV_LINKS } from '../../data/navigation';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            <h3 className="footer-title">{BUSINESS.name}</h3>
            <p className="footer-tagline">{BUSINESS.tagline}</p>
            <p className="footer-description">
              Más de 30 años asesorando PyMEs en el Gran Buenos Aires con profesionalismo, cercanía y compromiso.
            </p>
          </div>

          <div className="footer-nav">
            <h4 className="footer-heading">Navegación</h4>
            <ul className="footer-link-list">
              {NAV_LINKS.map(({ path, label }) => (
                <li key={path}>
                  <Link to={path} className="footer-link">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-heading">Contacto</h4>
            <ul className="footer-contact-list">
              <li className="footer-contact-item">
                <MapPin size={16} />
                <span>{BUSINESS.address}</span>
              </li>
              <li className="footer-contact-item">
                <Phone size={16} />
                <a href={BUSINESS.whatsappSimpleUrl}>{BUSINESS.phoneDisplay}</a>
              </li>
              <li className="footer-contact-item">
                <Mail size={16} />
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </li>
              <li className="footer-contact-item">
                <Clock size={16} />
                <span>{BUSINESS.hours}</span>
              </li>
            </ul>
          </div>

          <div className="footer-map">
            <h4 className="footer-heading">Ubicación</h4>
            <div className="footer-map-container">
              <iframe
                src={BUSINESS.mapsEmbedUrl}
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación de Morales & Asociados en Ramos Mejía"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>© {currentYear} Estudio Contable Morales & Asociados. Todos los derechos reservados.</p>
          <p className="footer-legal">
            Desarrollado por{' '}
            <a
              href="https://github.com/lucas-romero-47/mi-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-dev-link"
            >
              Lucas Agustín Romero
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
