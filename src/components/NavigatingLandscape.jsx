import weAreExpertIllustration from '../assets/landscape-we-are-expert.webp';
import { landscapeInsights } from '../data/landingData';
import './NavigatingLandscape.css';

function InsightIcon({ type }) {
  if (type === 'trends') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
        <path d="M19 16l.7 1.8L21.5 18.5l-1.8.7L19 21l-.7-1.8L16.5 18.5l1.8-.7L19 16z" />
      </svg>
    );
  }

  if (type === 'persona') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    );
  }

  if (type === 'competitor') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11 14 15 10" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function NavigatingLandscape() {
  return (
    <section
      className="landscape"
      aria-labelledby="landscape-heading"
    >
      <div className="container">
        <header className="landscape__header">
          <h2 id="landscape-heading" className="section-heading">
            Navigating Real Estate&apos;s Digital Landscape
          </h2>
          <p className="section-subtitle">
            Insights for Real Estate Marketing Advantage
          </p>
        </header>
        <div className="landscape__layout">
          <ul className="landscape__list">
            {landscapeInsights.map((item) => (
              <li key={item.id} className="landscape__card">
                <span className="landscape__icon">
                  <InsightIcon type={item.iconType} />
                </span>
                <div className="landscape__card-body">
                  <h3 className="landscape__card-title">{item.title}</h3>
                  <p className="landscape__card-text">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="landscape__visual">
            <img
              src={weAreExpertIllustration}
              alt="Marketing specialist standing beside a board reading We Are Expert"
              width="793"
              height="736"
              loading="lazy"
              decoding="async"
              className="landscape__image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default NavigatingLandscape;
