import { STRINGS } from '../constants/strings';
import { CarIcon, ClockIcon, ShieldIcon, WhatsAppIcon } from './Icons';
import { SectionHeader } from './SectionHeader';
import './WhyChooseUs.css';

const ICON_MAP = {
  punctual: ClockIcon,
  chauffeurs: ShieldIcon,
  fleet: CarIcon,
  support: WhatsAppIcon,
};

export function WhyChooseUs() {
  const { whyChooseUs } = STRINGS;

  return (
    <section className="section">
      <div className="container">
        <SectionHeader
          eyebrow={whyChooseUs.eyebrow}
          title={whyChooseUs.title}
          subtitle={whyChooseUs.subtitle}
        />

        <div className="why-grid">
          {whyChooseUs.items.map((item) => {
            const IconComponent = ICON_MAP[item.id] || ShieldIcon;
            return (
              <article key={item.id} className="why-card">
                <div className="why-card__icon">
                  <IconComponent size={22} />
                </div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
