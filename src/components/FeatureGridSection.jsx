import './FeatureGridSection.css';

function FeatureGridSection({ id, heading, items }) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      className="feature-section"
      aria-labelledby={headingId}
    >
      <div className="container">
        <h2 id={headingId} className="section-heading feature-section__heading">
          {heading}
        </h2>
        <ul className="feature-section__grid">
          {items.map((item) => (
            <li key={item.id} className="feature-section__item">
              <img
                src={item.icon}
                alt=""
                width="190"
                height="190"
                loading="lazy"
                decoding="async"
                className="feature-section__icon"
              />
              <h3 className="feature-section__title">{item.title}</h3>
              <p className="feature-section__description">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default FeatureGridSection;
