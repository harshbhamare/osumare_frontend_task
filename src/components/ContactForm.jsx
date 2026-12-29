import { useState } from 'react';
import Button from './Button';
import './ContactForm.css';

const initialFormState = {
  name: '',
  phone: '',
  email: '',
  message: '',
};

function ContactForm() {
  const [formData, setFormData] = useState(initialFormState);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormData(initialFormState);
  };

  return (
    <section
      id="contact"
      className="contact ambient-glow"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <header className="contact__header">
          <h2 id="contact-heading" className="section-heading">
            Connect with Our Digital Marketing Experts
          </h2>
          <p className="section-subtitle contact__subtitle">
            Reach Out for Tailored Strategies and Results-Driven Solutions.
            Let&apos;s Elevate Your Online Presence Together
          </p>
        </header>
        <form className="contact__card" onSubmit={handleSubmit}>
          <div className="contact__fields">
            <div className="contact__column">
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  className="contact__input"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="contact-phone" className="contact__label">
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Enter your Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="contact__input"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="contact__input"
                />
              </div>
            </div>
            <div className="contact__column">
              <div className="contact__field contact__field--full">
                <label htmlFor="contact-message" className="contact__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Enter your Message."
                  value={formData.message}
                  onChange={handleChange}
                  className="contact__input contact__textarea"
                />
              </div>
            </div>
          </div>
          {submitted && (
            <p className="contact__status" role="status" aria-live="polite">
              Thank you for reaching out. Our team will contact you shortly.
            </p>
          )}
          <div className="contact__actions">
            <Button type="submit" variant="primary" size="lg">
              Get started
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ContactForm;
