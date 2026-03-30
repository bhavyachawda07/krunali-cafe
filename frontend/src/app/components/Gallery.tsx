import { useState } from 'react';
import '../styles/Gallery.css';

const galleryImages = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1760863264489-b051feacddaf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5naW5nJTIwcGxhbnRzJTIwaW5kb29yJTIwY2FmZXxlbnwxfHx8fDE3NzQ4Nzc1MTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Hanging plants in cafe'
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1755183813510-ece4dd2efc24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMHNlYXRpbmclMjBncmVlbmVyeXxlbnwxfHx8fDE3NzQ4Nzc1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Cozy seating area with plants'
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1769501203611-8fdaa2373826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3RhbmljYWwlMjBjYWZlJTIwaW50ZXJpb3IlMjBuYXR1cmFsJTIwbGlnaHR8ZW58MXx8fHwxNzc0ODc3NTE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Natural sunlight interior'
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1762928289062-49d58c589dd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMHBsYW50cyUyMHJlc3RhdXJhbnQlMjBkZWNvcnxlbnwxfHx8fDE3NzQ4Nzc1MTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Green plants decor'
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1764002673510-4b2b0ee38078?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFudCUyMGNhZmUlMjBpbnRlcmlvciUyMGNvenl8ZW58MXx8fHwxNzc0ODc3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Plant cafe interior'
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1635042932151-3cb334d4841a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBzaG9wJTIwZ3JlZW5lcnklMjBwbGFudHN8ZW58MXx8fHwxNzc0ODc3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Coffee shop with greenery'
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1753791271805-0dc8add665e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWZlJTIwd29vZGVuJTIwZnVybml0dXJlJTIwc3VubGlnaHR8ZW58MXx8fHwxNzc0ODc3NTE0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Wooden furniture with sunlight'
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1698626533257-19bfd2e77b66?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGNvZmZlZSUyMGN1cCUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzQ4Nzc1MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    alt: 'Aesthetic coffee setup'
  }
];

export function Gallery() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const openLightbox = (url: string) => {
    setLightboxImage(url);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Our Green Space</h2>
          <p>Step into our botanical sanctuary</p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="gallery-item animate-on-scroll"
              onClick={() => openLightbox(image.url)}
            >
              <img src={image.url} alt={image.alt} loading="lazy" />
              <div className="gallery-overlay">
                <span className="zoom-icon">🔍</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxImage && (
        <div className="lightbox" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox}>
            ✕
          </button>
          <img src={lightboxImage} alt="Gallery fullscreen" />
        </div>
      )}
    </section>
  );
}