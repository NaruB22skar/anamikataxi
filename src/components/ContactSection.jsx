import { STRINGS } from '../constants/strings';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import { SectionHeader } from './SectionHeader';
import './ContactSection.css';

const CONTACT_ICONS = {
  phone: PhoneIcon,
  whatsapp: WhatsAppIcon,
  office: MapPinIcon,
  hours: ClockIcon,
};

export function ContactSection() {
  const { contactSection, contact } = STRINGS;
  const whatsappHref = buildWhatsAppUrl(STRINGS.whatsappFloat.defaultMessage);

  const getCardHref = (id) => {
    if (id === 'phone') return `tel:${contact.phoneRaw}`;
    if (id === 'whatsapp') return whatsappHref;
    if (id === 'office') return '#book';
    return '#routes';
  };

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow={contactSection.eyebrow}
          title={contactSection.title}
          subtitle={contactSection.subtitle}
        />

        <div className="contact-grid">
          {contactSection.cards.map((card) => {
            const IconComponent = CONTACT_ICONS[card.id] || PhoneIcon;
            const isExternal = card.id === 'whatsapp';

            return (
              <article key={card.id} className="contact-card">
                <div className={`contact-card__icon contact-card__icon--${card.id}`}>
                  <IconComponent size={22} />
                </div>
                <h3 className="contact-card__title">{card.title}</h3>
                <p className="contact-card__value">{card.value}</p>
                <p className="contact-card__subtext">{card.subtext}</p>
                <a
                  href={getCardHref(card.id)}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="contact-card__link"
                >
                  {card.actionLabel} →
                </a>
              </article>
            );
          })}
        </div>

        <div className="contact-banner">
          <div>
            <h3 className="contact-banner__title">{contactSection.bannerTitle}</h3>
            <p className="contact-banner__subtitle">{contactSection.bannerSubtitle}</p>
          </div>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <WhatsAppIcon size={18} />
            <span>{contactSection.bannerCta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
