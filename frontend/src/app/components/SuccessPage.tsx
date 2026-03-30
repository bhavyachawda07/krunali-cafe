'use client';

import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import '../styles/SuccessPage.css';

interface SuccessPageProps {
  onBackToHome: () => void;
  orderSummary: {
    items: any[];
    total: number;
    orderNumber: string;
  };
}

export function SuccessPage({ onBackToHome, orderSummary }: SuccessPageProps) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate order processing
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="success-container loading">
        <div className="loader-content">
          <div className="sprout-loader">🌱</div>
          <h2>Processing Your Order...</h2>
          <p>We're preparing your nature-filled experience.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="success-container fade-in">
      <div className="success-card">
        <div className="success-icon">✅</div>
        <h1>Order Placed Successfully!</h1>
        <p className="order-number">Order #{orderSummary.orderNumber}</p>
        
        <div className="order-summary-box">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {orderSummary.items.map((item, index) => (
              <div key={index} className="summary-item">
                <span className="item-name">{item.name} x {item.quantity}</span>
                <span className="item-price">{item.price}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total Paid</span>
            <span>₹{orderSummary.total}</span>
          </div>
        </div>

        <div className="delivery-info">
          <p><strong>Estimated Preparation:</strong> 15-20 minutes</p>
          <p>We'll notify you when your items are ready for pickup or delivery.</p>
        </div>

        <button className="btn btn-primary home-btn" onClick={onBackToHome}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
