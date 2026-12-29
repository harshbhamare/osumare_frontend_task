import Button from './Button';
import './PeaceOfMind.css';

function PeaceOfMind() {
  return (
    <section
      className="peace-of-mind ambient-glow"
      aria-labelledby="peace-of-mind-heading"
    >
      <div className="container peace-of-mind__inner">
        <h2 id="peace-of-mind-heading" className="section-heading">
          Your Peace of Mind
        </h2>
        <p className="peace-of-mind__description">
          Through our conversion-focused strategies, we ensure that property
          seekers are not just visitors, but engaged prospects ready to make
          their next move in the real estate market
        </p>
        <div className="peace-of-mind__actions">
          <Button href="#contact" variant="primary" size="md">
            Get started
          </Button>
        </div>
      </div>
    </section>
  );
}

export default PeaceOfMind;
