import digitalMasteryIllustration from '../assets/digital-mastery-growth.webp';
import Button from './Button';
import './DigitalMastery.css';

function DigitalMastery() {
  return (
    <section
      id="digital-mastery"
      className="digital-mastery"
      aria-labelledby="digital-mastery-heading"
    >
      <div className="container">
        <h2 id="digital-mastery-heading" className="digital-mastery__heading">
          Real Estate-Focused Digital Mastery
        </h2>
        <div className="digital-mastery__grid">
          <img
            src={digitalMasteryIllustration}
            alt="Person pushing a rising growth arrow symbolizing real estate digital success"
            width="508"
            height="342"
            loading="lazy"
            decoding="async"
            className="digital-mastery__image"
          />
          <div className="digital-mastery__content">
            <h3 className="digital-mastery__title">
              Unlock the Potential of Digital Real Estate Excellence
            </h3>
            <p className="digital-mastery__description">
              At Osumare, we understand that the real estate landscape demands a
              digital presence that aligns with the intricacies of property
              marketing. Our range of specialized services is meticulously
              designed to catapult your brand&apos;s success in the ever-evolving
              digital property market.
            </p>
            <div className="digital-mastery__actions">
              <Button href="#contact" variant="primary" size="md">
                Get started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigitalMastery;
