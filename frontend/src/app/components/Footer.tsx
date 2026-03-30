import '../styles/Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">🌿</span>
              <span className="logo-text">GreenLeaf Cafe</span>
            </div>
            <p className="footer-description">
              A botanical sanctuary where nature meets exceptional coffee.
              Experience tranquility in every sip.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Facebook">📘</a>
              <a href="#" className="social-icon" aria-label="Instagram">📷</a>
              <a href="#" className="social-icon" aria-label="Twitter">🐦</a>
              <a href="#" className="social-icon" aria-label="Pinterest">📌</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a onClick={() => scrollToSection('home')}>Home</a></li>
              <li><a onClick={() => scrollToSection('about')}>About Us</a></li>
              <li><a onClick={() => scrollToSection('menu')}>Menu</a></li>
              <li><a onClick={() => scrollToSection('gallery')}>Gallery</a></li>
              <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Our Menu</h4>
            <ul className="footer-links">
              <li><a href="#">Coffee & Beverages</a></li>
              <li><a href="#">Organic Snacks</a></li>
              <li><a href="#">Fresh Pastries</a></li>
              <li><a href="#">Healthy Desserts</a></li>
              <li><a href="#">Special Diet Options</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <span>📍</span>
                <span>Dindoli<br />Surat </span>
              </li>
              <li>
                <span>📞</span>
                <span>+91 94082 50873</span>
              </li>
              <li>
                <span>✉️</span>
                <span>krunalisonawane1709@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} GreenLeaf Cafe. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <span>•</span>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
