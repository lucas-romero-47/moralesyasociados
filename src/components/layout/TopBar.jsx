import { Mail, Phone } from 'lucide-react';
import { BUSINESS } from '../../data/config';
import './TopBar.css';

export default function TopBar() {
  return (
    <div className="topbar" id="topbar">
      <div className="container topbar-content">
        <a href={`mailto:${BUSINESS.email}`} className="topbar-item" aria-label="Enviar email">
          <Mail size={14} />
          <span>{BUSINESS.email}</span>
        </a>
        <a href={BUSINESS.whatsappSimpleUrl} className="topbar-item" target="_blank" rel="noopener noreferrer" aria-label="Llamar o enviar WhatsApp">
          <Phone size={14} />
          <span>{BUSINESS.phone}</span>
        </a>
      </div>
    </div>
  );
}
