'use client';

import React, { useState, useEffect } from 'react';
import '../styles/ReservationSuccess.css';

interface ReservationSuccessProps {
  onBackToHome: () => void;
  bookingDetails: {
    name: string;
    date: string;
    time: string;
    people: string;
    bookingId: string;
  };
}

export function ReservationSuccess({ onBackToHome, bookingDetails }: ReservationSuccessProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate availability check and booking processing
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="reservation-success-container loading">
        <div className="loader-content">
          <div className="calendar-loader">📅</div>
          <h2>Checking Availability...</h2>
          <p>We're finding the perfect table for you.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reservation-success-container fade-in">
      <div className="success-card booking">
        <div className="success-icon">🎋</div>
        <h1>Table Booked Successfully!</h1>
        <p className="booking-id">Booking ID: {bookingDetails.bookingId}</p>
        
        <div className="booking-summary-box">
          <h3>Reservation Details</h3>
          <div className="summary-details">
            <div className="detail-item">
              <span className="label">Guest Name:</span>
              <span className="value">{bookingDetails.name}</span>
            </div>
            <div className="detail-item">
              <span className="label">Date:</span>
              <span className="value">{bookingDetails.date}</span>
            </div>
            <div className="detail-item">
              <span className="label">Time:</span>
              <span className="value">{bookingDetails.time}</span>
            </div>
            <div className="detail-item">
              <span className="label">Table for:</span>
              <span className="value">{bookingDetails.people} {parseInt(bookingDetails.people) === 1 ? 'Person' : 'People'}</span>
            </div>
          </div>
        </div>

        <div className="reservation-info-note">
          <p><strong>A tranquil space awaits you.</strong></p>
          <p>Please arrive 5 minutes early. We'll hold your table for 15 minutes past your booking time.</p>
        </div>

        <button className="btn btn-primary home-btn" onClick={onBackToHome}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
