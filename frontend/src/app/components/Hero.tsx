import { useState, useEffect } from 'react';
import '../styles/Hero.css';

const heroImages = [
  'https://images.unsplash.com/photo-1764002673510-4b2b0ee38078?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFudCUyMGNhZmUlMjBpbnRlcmlvciUyMGNvenl8ZW58MXx8fHwxNzc0ODc3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1635042932151-3cb334d4841a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwZ3JlZW5lcnklMjBwbGFudHN8ZW58MXx8fHwxNzc0ODc3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
  'https://images.unsplash.com/photo-1753791271805-0dc8add665e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwd29vZGVuJTIwZnVybml0dXJlJTIwc3VubGlnaHR8ZW58MXx8fHwxNzc0ODc3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080'
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToReservation = () => {
    const element = document.getElementById('reservation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero" id="home">
      {heroImages.map((image, index) => (
        <div
          key={index}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${image})` }}
        />
      ))}
      
      <div className="hero-overlay" />
      
      <div className="hero-content">
        <h1 className="hero-title">Relax. Sip. Breathe.</h1>
        <p className="hero-subtitle">A nature-inspired cafe experience</p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={scrollToMenu}>
            View Menu
          </button>
          <button className="btn btn-secondary" onClick={scrollToReservation}>
            Book Table
          </button>
        </div>
      </div>

      <div className="slide-indicators">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
