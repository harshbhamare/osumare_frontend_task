import { useState } from 'react';
import { faqItems } from '../data/landingData';
import './Faq.css';

function Faq() {
  const [openId, setOpenId] = useState('faq-3');

  const handleToggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="faq" aria-labelledby="faq-heading">
      <div className="container">
        <header className="faq__header">
          <h2 id="faq-heading" className="section-heading">
            Frequently Asked Questions
          </h2>
          <p className="section-subtitle faq__subtitle">
            Pinpoint your audience with precision, ensuring your marketing
            efforts reach those most likely to engage with your brand.
          </p>
        </header>
        <div className="faq__list">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;

            return (
              <div key={item.id} className="faq__item">
                <h3 className="faq__question-heading">
                  <button
                    type="button"
                    className={`faq__trigger ${isOpen ? 'faq__trigger--open' : ''}`}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                  >
                    <span>{item.question}</span>
                    <svg
                      className={`faq__chevron ${isOpen ? 'faq__chevron--open' : ''}`}
                      viewBox="0 0 24 24"
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className="faq__panel"
                  hidden={!isOpen}
                >
                  <p className="faq__answer">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Faq;
