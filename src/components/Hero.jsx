import { HERO_IMAGE } from '../assets/media';
import { STRINGS } from '../constants/strings';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { ArrowRightIcon, CheckCircleIcon, ClockIcon, WhatsAppIcon } from './Icons';
import './Hero.css';

export function Hero({ onBookClick }) {
  const whatsappHref = buildWhatsAppUrl(STRINGS.whatsappFloat.defaultMessage);

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow">{STRINGS.hero.eyebrow}</span>

          <h1 className="hero__title">
            {STRINGS.hero.titleLine1}{' '}
            <span className="hero__title-highlight">{STRINGS.hero.titleHighlight}</span>
          </h1>

          <p className="hero__subtitle">{STRINGS.hero.subtitle}</p>

          <ul className="hero__highlights">
            {STRINGS.hero.highlights.map((item) => (
              <li key={item.id} className="hero__highlight-item">
                <CheckCircleIcon size={17} />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="hero__ctas">
            <button type="button" className="btn btn--primary" onClick={onBookClick}>
              <span>{STRINGS.hero.primaryCta}</span>
              <ArrowRightIcon size={17} />
            </button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp"
            >
              <WhatsAppIcon size={18} />
              <span>{STRINGS.hero.secondaryCta}</span>
            </a>
            <a href="#routes" className="btn btn--outline">
              <span>{STRINGS.hero.exploreRoutesCta}</span>
            </a>
          </div>

          <div className="hero__stats">
            {STRINGS.hero.stats.map((stat) => (
              <div key={stat.label} className="hero__stat">
                <strong className="hero__stat-value">{stat.value}</strong>
                <span className="hero__stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-card">
            <img
              src={HERO_IMAGE}
              alt={STRINGS.hero.imageAlt}
              className="hero__image"
            />
            <div className="hero__floating-badge">
              <span className="hero__badge-icon">
                <ClockIcon size={20} />
              </span>
              <div>
                <p className="hero__badge-title">{STRINGS.hero.floatingBadgeTitle}</p>
                <p className="hero__badge-sub">{STRINGS.hero.floatingBadgeSubtitle}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
