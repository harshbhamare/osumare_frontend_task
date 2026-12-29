import './ServiceCard.css';

function ServiceCard({ title, description, icon }) {
  return (
    <li className="service-grid__item">
      <article className="service-card">
        <img
          src={icon}
          alt=""
          width="52"
          height="52"
          loading="lazy"
          decoding="async"
          className="service-card__icon"
        />
        <h3 className="service-card__title">{title}</h3>
        <p className="service-card__description">{description}</p>
      </article>
    </li>
  );
}

export default ServiceCard;
