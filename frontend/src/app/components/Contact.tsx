import { useState } from 'react';
import '../styles/Contact.css';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! We'll get back to you soon.`);
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Get In Touch</h2>
          <p>We'd love to hear from you</p>
        </div>

        <div className="contact-content">
          <div className="contact-info animate-on-scroll">
            <h3>Visit Us</h3>
            <p className="contact-intro">
              Come experience our botanical paradise. We're open daily and always
              ready to serve you the finest organic coffee and treats.
            </p>

            <div className="info-box">
              <div className="info-icon">📍</div>
              <div>
                <h4>Address</h4>
                <p>Dindoli<br />Surat</p>
              </div>
            </div>

            <div className="info-box">
              <div className="info-icon">📞</div>
              <div>
                <h4>Phone</h4>
                <p>+91 94082 50873</p>
              </div>
            </div>

            <div className="info-box">
              <div className="info-icon">✉️</div>
              <div>
                <h4>Email</h4>
                <p>krunalisonawane1709@gmail.com</p>
              </div>
            </div>

            <div className="info-box">
              <div className="info-icon">🕐</div>
              <div>
                <h4>Hours</h4>
                <p>Mon - Fri: 7:00 AM - 8:00 PM<br />Sat - Sun: 8:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div className="map-placeholder">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019323122203!2d-122.41941708468186!3d37.77492977975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen
                loading="lazy"
                title="Cafe location map"
              />
            </div>
          </div>

          <form className="contact-form animate-on-scroll" onSubmit={handleSubmit}>
            <h3>Send Us a Message</h3>

            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us what's on your mind..."
                rows={6}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}