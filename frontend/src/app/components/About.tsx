import '../styles/About.css';

export function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>About Our Cafe</h2>
        </div>
        
        <div className="about-content">
          <div className="about-image animate-on-scroll">
            <img 
              src="https://images.unsplash.com/photo-1769501203611-8fdaa2373826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3RhbmljYWwlMjBjYWZlJTIwaW50ZXJpb3IlMjBuYXR1cmFsJTIwbGlnaHR8ZW58MXx8fHwxNzc0ODc3NTE4fDA&ixlib=rb-4.1.0&q=80&w=1080" 
              alt="Botanical cafe interior" 
            />
            <div className="about-image-overlay">
              <span className="overlay-icon">🌱</span>
            </div>
          </div>
          
          <div className="about-text animate-on-scroll">
            <h3>Where Nature Meets Coffee</h3>
            <p>
              Welcome to GreenLeaf Cafe, a tranquil sanctuary where the aroma of freshly 
              brewed coffee blends seamlessly with the fresh scent of lush greenery. Our 
              eco-friendly space is designed to provide you with a peaceful retreat from 
              the hustle and bustle of daily life.
            </p>
            <p>
              Every corner of our cafe is thoughtfully curated with plants, natural materials, 
              and warm lighting to create an Instagram-worthy atmosphere that soothes your 
              soul while you enjoy our carefully crafted beverages and organic treats.
            </p>
            
            <div className="about-highlights">
              <div className="highlight-card">
                <div className="highlight-icon">🌿</div>
                <h4>Organic Ingredients</h4>
                <p>Locally sourced, sustainably grown ingredients in every dish</p>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">☕</div>
                <h4>Freshly Brewed Coffee</h4>
                <p>Artisan coffee roasted to perfection by expert baristas</p>
              </div>
              
              <div className="highlight-card">
                <div className="highlight-icon">🪴</div>
                <h4>Calm Green Ambiance</h4>
                <p>Surrounded by plants for a peaceful, rejuvenating experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}