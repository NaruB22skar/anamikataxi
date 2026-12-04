import { useState } from 'react';
import { STRINGS } from '../constants/strings';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { CarIcon, CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import './Navbar.css';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(STRINGS.whatsappFloat.defaultMessage);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" aria-label={STRINGS.brand.name}>
          <span className="navbar__logo-badge">
            <CarIcon size={20} />
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">{STRINGS.brand.name}</span>
            <span className="navbar__brand-sub">{STRINGS.brand.shortTag}</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Main navigation">
          <ul className="navbar__links">
            {STRINGS.navigation.links.map((link) => (
              <li key={link.id}>
                <a href={link.href} className="navbar__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a href={`tel:${STRINGS.contact.phoneRaw}`} className="btn btn--outline navbar__btn">
            <PhoneIcon size={16} />
            <span>{STRINGS.navigation.callButton}</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--whatsapp navbar__btn"
          >
            <WhatsAppIcon size={16} />
            <span>{STRINGS.navigation.whatsappButton}</span>
          </a>
        </div>

        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={
            mobileOpen ? STRINGS.navigation.menuCloseLabel : STRINGS.navigation.menuOpenLabel
          }
        >
          {mobileOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer">
          <div className="container navbar__mobile-inner">
            <ul className="navbar__mobile-links">
              {STRINGS.navigation.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="navbar__mobile-link"
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="navbar__mobile-actions">
              <a
                href={`tel:${STRINGS.contact.phoneRaw}`}
                className="btn btn--outline"
                onClick={handleLinkClick}
              >
                <PhoneIcon size={16} />
                <span>{STRINGS.contact.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
                onClick={handleLinkClick}
              >
                <WhatsAppIcon size={16} />
                <span>{STRINGS.navigation.whatsappButton}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
