import '../styles/Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    text: 'The most peaceful cafe I\'ve ever been to! The plants create such a calming atmosphere, and the coffee is absolutely divine. It\'s become my go-to spot for weekend brunches.',
    image: '👩'
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: 'GreenLeaf Cafe is a hidden gem! The natural aesthetic is Instagram-worthy, and the food is fresh and organic. The staff is incredibly friendly and knowledgeable about their sustainable practices.',
    image: '👨'
  },
  {
    id: 3,
    name: 'Emma Williams',
    rating: 5,
    text: 'I love working from here! The greenery makes it feel like an oasis in the city. Fast WiFi, comfortable seating, and amazing matcha lattes. Couldn\'t ask for a better spot!',
    image: '👱‍♀️'
  }
];

export function Testimonials() {
  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>What Our Customers Say</h2>
          <p>Real stories from our plant-loving community</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card card animate-on-scroll">
              <div className="testimonial-header">
                <div className="testimonial-avatar">{testimonial.image}</div>
                <div className="testimonial-info">
                  <h4>{testimonial.name}</h4>
                  <div className="rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="star">⭐</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="quote-icon">❝</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}