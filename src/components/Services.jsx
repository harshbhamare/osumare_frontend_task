import { services } from '../data/services';
import Button from './Button';
import ServiceCard from './ServiceCard';
import './Services.css';

function Services() {
  return (
    <section
      id="services"
      className="services"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <header className="services__header">
          <h2 id="services-heading" className="services__heading">
            Our Service Offerings
          </h2>
          <p className="services__subtitle">
            Strategies that Drive Property Market Excellence
          </p>
        </header>
        <ul className="services__grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </ul>
        <div className="services__actions">
          <Button href="#contact" variant="primary" size="md">
            Get started
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Services;
