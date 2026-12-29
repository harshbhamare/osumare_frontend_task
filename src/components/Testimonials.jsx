import testimonialVideo from '../assets/testimonial-tabish-video.webp';
import './Testimonials.css';

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <header className="testimonials__header">
          <h2 id="testimonials-heading" className="section-heading">
            What Our Pharma Partners Say
          </h2>
          <p className="section-subtitle">
            Driving Transformations, One Brand at a Time
          </p>
        </header>
        <article className="testimonial-card">
          <button
            type="button"
            className="testimonial-card__media"
            aria-label="Play Tabish khan testimonial video"
          >
            <img
              src={testimonialVideo}
              alt="Tabish khan video testimonial preview"
              width="600"
              height="464"
              loading="lazy"
              decoding="async"
              className="testimonial-card__video"
            />
          </button>
          <div className="testimonial-card__body">
            <div className="testimonial-card__author-row">
              <div className="testimonial-card__author">
                <span
                  className="testimonial-card__avatar"
                  aria-hidden="true"
                >
                  TK
                </span>
                <h3 className="testimonial-card__name">Tabish khan</h3>
              </div>
              <svg
                className="testimonial-card__quote-mark"
                viewBox="0 0 48 48"
                width="48"
                height="48"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M10 14h10v10c0 6.6-4.1 11.4-10 13l-1.6-3.8c3.3-1.2 5.4-3.7 5.8-7.2H10V14zm18 0h10v10c0 6.6-4.1 11.4-10 13l-1.6-3.8c3.3-1.2 5.4-3.7 5.8-7.2H28V14z" />
              </svg>
            </div>
            <blockquote className="testimonial-card__quote">
              <p>
                Osumare&apos;s expertise in pharma marketing is unparalleled.
                Their strategies helped us navigate complex regulations while
                driving remarkable growth.
              </p>
            </blockquote>
          </div>
        </article>
        <div className="testimonials__controls">
          <button
            type="button"
            className="testimonials__arrow"
            aria-label="Previous testimonial"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <button
            type="button"
            className="testimonials__arrow"
            aria-label="Next testimonial"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
