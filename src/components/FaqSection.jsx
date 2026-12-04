import { useState } from 'react';
import { STRINGS } from '../constants/strings';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';
import { SectionHeader } from './SectionHeader';
import './FaqSection.css';

export function FaqSection() {
  const { faqSection, whatsappFloat } = STRINGS;
  const faqItems = faqSection?.items ?? [];
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);
  const whatsappHref = buildWhatsAppUrl(whatsappFloat.defaultMessage);

  if (faqItems.length === 0) {
    return null;
  }

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section section--alt">
      <div className="container">
        <SectionHeader
          eyebrow={faqSection.eyebrow}
          title={faqSection.title}
          subtitle={faqSection.subtitle}
        />

        <div className="faq-list">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
              >
                <button
                  id={buttonId}
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="faq-item__question">{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="faq-item__answer"
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="faq-cta">
          <p className="faq-cta__text">{faqSection.helpNote}</p>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp"
          >
            <WhatsAppIcon size={18} />
            <span>{faqSection.helpCta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
