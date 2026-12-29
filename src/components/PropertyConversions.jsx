import propertyPurchaseIllustration from '../assets/property-purchase-search.webp';
import Button from './Button';
import './PropertyConversions.css';

function PropertyConversions() {
  return (
    <section
      className="conversions-intro"
      aria-labelledby="conversions-intro-heading"
    >
      <div className="container">
        <header className="conversions-intro__header">
          <h2 id="conversions-intro-heading" className="section-heading">
            Driving Property Inquiries to Conversions
          </h2>
          <p className="section-subtitle">
            Streamlined Strategies for Real Estate Success
          </p>
        </header>
        <div className="conversions-intro__grid">
          <img
            src={propertyPurchaseIllustration}
            alt="House viewed through a magnifying glass representing optimized property discovery"
            width="500"
            height="400"
            loading="lazy"
            decoding="async"
            className="conversions-intro__image"
          />
          <div className="conversions-intro__content">
            <h3 className="conversions-intro__title">
              Optimized Path to Property Purchase
            </h3>
            <p className="conversions-intro__description">
              In the dynamic realm of real estate, the journey from a property
              inquiry to a successful conversion demands a well-crafted approach.
              At Osumare, we specialize in guiding potential buyers through this
              journey seamlessly, maximizing inquiries-turned-conversions with
              expert strategies.
            </p>
            <div className="conversions-intro__actions">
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

export default PropertyConversions;
