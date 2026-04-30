import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BUSINESS } from '../../data/config';
import './ContactInfo.css';

const CONTACT_DETAILS = [
  { icon: MapPin, label: 'Dirección', value: BUSINESS.address, href: null },
  { icon: Phone, label: 'Teléfono / WhatsApp', value: BUSINESS.phoneDisplay, href: BUSINESS.whatsappSimpleUrl },
  { icon: Mail, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
  { icon: Clock, label: 'Horario de Atención', value: BUSINESS.hours, href: null },
];

export default function ContactInfo() {
  return (
    <div className="contact-info" id="contact-info">
      <h3 className="contact-info-title">Información de Contacto</h3>
      <p className="contact-info-subtitle">
        Estamos para ayudarte. Contactanos por cualquiera de estos medios o visitanos en nuestra oficina.
      </p>

      <div className="contact-info-list">
        {CONTACT_DETAILS.map(({ icon: Icon, label, value, href }) => (
          <div className="contact-info-item" key={label}>
            <div className="contact-info-icon">
              <Icon size={20} />
            </div>
            <div>
              <p className="contact-info-label">{label}</p>
              {href ? (
                <a href={href} className="contact-info-value contact-info-link" target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
                  {value}
                </a>
              ) : (
                <p className="contact-info-value">{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="contact-info-map">
        <iframe
          src={BUSINESS.mapsEmbedUrl}
          width="100%"
          height="250"
          style={{ border: 0, borderRadius: 'var(--radius-md)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Ubicación del Estudio Contable Morales & Asociados"
        />
      </div>
    </div>
  );
}
