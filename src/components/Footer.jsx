import { STRINGS } from '../constants/strings';
import { CarIcon, MapPinIcon, PhoneIcon } from './Icons';
import './Footer.css';

export function Footer({ onSelectRoute }) {
  const { brand, navigation, routesSection, contact, footer } = STRINGS;

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand-col">
          <a href="#home" className="footer__brand">
            <span className="footer__logo">
              <CarIcon size={20} />
            </span>
            <span className="footer__brand-name">{brand.name}</span>
          </a>
          <p className="footer__desc">{footer.description}</p>
        </div>

        <div>
          <h4 className="footer__heading">{footer.quickLinksHeading}</h4>
          <ul className="footer__list">
            {navigation.links.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="footer__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">{footer.routesHeading}</h4>
          <ul className="footer__list">
            {routesSection.routes.map((route) => (
              <li key={route.id}>
                <button
                  type="button"
                  className="footer__route-btn"
                  onClick={() => onSelectRoute(route.name)}
                >
                  {route.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer__heading">{footer.contactHeading}</h4>
          <ul className="footer__contact-list">
            <li>
              <PhoneIcon size={15} />
              <a href={`tel:${contact.phoneRaw}`}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <MapPinIcon size={15} />
              <span>
                {contact.addressLine1}, {contact.addressLine2}
              </span>
            </li>
            <li>
              <span>{contact.serviceHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>{footer.copyright}</p>
          <p>{footer.bottomNote}</p>
        </div>
      </div>
    </footer>
  );
}
