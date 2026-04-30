import { MessageCircle } from 'lucide-react';
import { BUSINESS } from '../../data/config';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  return (
    <a
      href={BUSINESS.whatsappUrl}
      className="whatsapp-button"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      id="whatsapp-btn"
    >
      <MessageCircle size={28} />
      <span className="whatsapp-tooltip">¡Chateá con nosotros!</span>
    </a>
  );
}
