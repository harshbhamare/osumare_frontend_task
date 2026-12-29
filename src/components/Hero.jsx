import heroIllustration from '../assets/hero-house-marketing.webp';
import Button from './Button';
import './Hero.css';

function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero__inner">
        <h1 id="hero-heading" className="hero__title">
          Elevate <span className="hero__highlight">Real Estate Success</span> with
          Osumare&apos;s Digital Expertise
        </h1>
        <p className="hero__subtitle">
          Tailored Solutions for Thriving in the Digital Real Estate Landscape
        </p>
        <div className="hero__actions">
          <Button href="#contact" variant="primary" size="lg">
            Get started
          </Button>
        </div>
        <img
          src={heroIllustration}
          alt="House with a hanging sign reading We Need Marketing"
          width="797"
          height="539"
          decoding="sync"
          fetchPriority="high"
          className="hero__image"
        />
      </div>
    </section>
  );
}

export default Hero;
