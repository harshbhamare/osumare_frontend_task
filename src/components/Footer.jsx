import logo from '../assets/osumare-logo.webp';
import { footerMenu } from '../data/landingData';
import './Footer.css';

function SocialIcon({ name }) {
  if (name === 'x') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (name === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }

  if (name === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z" />
      </svg>
    );
  }

  if (name === 'pinterest') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-3.64 19.31c-.05-.79-.1-2 .02-2.86l1.15-4.88s-.29-.59-.29-1.46c0-1.37.79-2.39 1.78-2.39.84 0 1.25.63 1.25 1.39 0 .85-.54 2.11-.82 3.29-.23.98.49 1.78 1.46 1.78 1.75 0 3.09-1.85 3.09-4.51 0-2.36-1.69-4.01-4.12-4.01-2.8 0-4.45 2.1-4.45 4.27 0 .85.33 1.75.73 2.24.08.1.09.18.07.28l-.27 1.11c-.04.18-.14.22-.33.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.04 6.6-6.04 3.46 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.96-.53-2.29-1.15l-.62 2.38c-.23.87-.84 1.96-1.25 2.62A10 10 0 1 0 12 2z" />
      </svg>
    );
  }

  if (name === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const socialLinks = [
  { name: 'x', label: 'Osumare on X', href: 'https://x.com' },
  { name: 'facebook', label: 'Osumare on Facebook', href: 'https://facebook.com' },
  { name: 'youtube', label: 'Osumare on YouTube', href: 'https://youtube.com' },
  { name: 'pinterest', label: 'Osumare on Pinterest', href: 'https://pinterest.com' },
  { name: 'whatsapp', label: 'Osumare on WhatsApp', href: 'https://whatsapp.com' },
  { name: 'instagram', label: 'Osumare on Instagram', href: 'https://instagram.com' },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__panel">
          <div className="site-footer__brand">
            <img
              src={logo}
              alt="Osumare"
              width="172"
              height="100"
              loading="lazy"
              decoding="async"
              className="site-footer__logo"
            />
            <p className="site-footer__summary">
              The best digital marketing agency in Pune with a proven track
              record of consistently delivering quality service.
            </p>
            <div className="site-footer__block">
              <h2 className="site-footer__heading">Address</h2>
              <address className="site-footer__address">
                Survey No. 43, Pathare Thube Nagar, Nagar Road, Kharadi,
                Pune-14, Maharashtra, India.
              </address>
            </div>
            <div className="site-footer__block">
              <h2 className="site-footer__heading">Contacts</h2>
              <ul className="site-footer__contacts">
                <li>
                  <a href="mailto:hello@osumare.in" className="site-footer__contact-link">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <polyline points="22 6 12 13 2 6" />
                    </svg>
                    <span>hello@osumare.in</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+918459876226" className="site-footer__contact-link">
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>+91 8459 8762 26</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <nav className="site-footer__menu" aria-label="Footer navigation">
            <h2 className="site-footer__column-title">Menu</h2>
            <ul className="site-footer__menu-list">
              {footerMenu.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="site-footer__menu-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-footer__social">
            <h2 className="site-footer__column-title">Social</h2>
            <ul className="site-footer__social-list">
              {socialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="site-footer__social-link"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="site-footer__copyright">
          © 2023 Osumare. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
