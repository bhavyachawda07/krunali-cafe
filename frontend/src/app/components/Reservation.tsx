import { useState } from 'react';
import '../styles/Reservation.css';

interface ReservationProps {
  onReservation: (details: any) => void;
}

export function Reservation({ onReservation }: ReservationProps) {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    people: '2'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onReservation(formData);
    // Reset form
    setFormData({
      name: '',
      date: '',
      time: '',
      people: '2'
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="reservation section" id="reservation">
      <div className="container">
        <div className="section-title animate-on-scroll">
          <h2>Reserve Your Table</h2>
          <p>Experience tranquility with every visit</p>
        </div>

        <div className="reservation-content">
          <div className="reservation-info animate-on-scroll">
            <h3>Why Book With Us?</h3>
            <div className="info-item">
              <span className="info-icon">🌿</span>
              <div>
                <h4>Peaceful Atmosphere</h4>
                <p>Enjoy our serene, plant-filled space away from the noise</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">☕</span>
              <div>
                <h4>Priority Service</h4>
                <p>Reserved tables get served first with our finest selections</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">🪴</span>
              <div>
                <h4>Best Seats</h4>
                <p>Choose from our coziest corners with beautiful plant views</p>
              </div>
            </div>
          </div>

          <form className="reservation-form animate-on-scroll" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date">Date</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Time</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="people">Number of People</label>
              <select
                id="people"
                name="people"
                value={formData.people}
                onChange={handleChange}
                required
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary">
              Book Table
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}