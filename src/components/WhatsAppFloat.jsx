import { STRINGS } from '../constants/strings';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';
import './WhatsAppFloat.css';

export function WhatsAppFloat() {
  const { whatsappFloat } = STRINGS;
  const href = buildWhatsAppUrl(whatsappFloat.defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label={whatsappFloat.ariaLabel}
    >
      <WhatsAppIcon size={22} />
      <span className="whatsapp-float__label">{whatsappFloat.label}</span>
    </a>
  );
}
