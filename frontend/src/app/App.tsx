import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Reservation } from './components/Reservation';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { useScrollReveal } from './hooks/useScrollReveal';
import { CartDrawer } from './components/Cart/CartDrawer';
import { Toaster } from 'sonner';

import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import '../styles/cafe.css';

import { SuccessPage } from './components/SuccessPage';
import { ReservationSuccess } from './components/ReservationSuccess';

export default function App() {
  useScrollReveal();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderSuccess, setIsOrderSuccess] = useState(false);
  const [orderDetails, setOrderDetails] = useState<any>(null);
  
  const [isReservationSuccess, setIsReservationSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState<any>(null);

  const handleCheckout = (details: any) => {
    setOrderDetails(details);
    setIsOrderSuccess(true);
    setIsCartOpen(false);
  };

  const handleReservation = (details: any) => {
    const bookingId = Math.random().toString(36).substr(2, 9).toUpperCase();
    setBookingDetails({ ...details, bookingId });
    setIsReservationSuccess(true);
  };

  const handleBackToHome = () => {
    setIsOrderSuccess(false);
    setOrderDetails(null);
    setIsReservationSuccess(false);
    setBookingDetails(null);
  };

  return (
    <ThemeProvider>
      <CartProvider>
        <Toaster position="top-right" richColors />
        <div className="app">
          {isOrderSuccess && orderDetails ? (
            <SuccessPage onBackToHome={handleBackToHome} orderSummary={orderDetails} />
          ) : isReservationSuccess && bookingDetails ? (
            <ReservationSuccess onBackToHome={handleBackToHome} bookingDetails={bookingDetails} />
          ) : (
            <>
              <Navbar onCartClick={() => setIsCartOpen(true)} />
              <Hero />
              <About />
              <Menu />
              <Gallery />
              <Reservation onReservation={handleReservation} />
              <Testimonials />
              <Contact />
              <Footer />
              <ScrollToTop />
            </>
          )}
          <CartDrawer 
            isOpen={isCartOpen} 
            onClose={() => setIsCartOpen(false)} 
            onCheckout={handleCheckout}
          />
        </div>
      </CartProvider>
    </ThemeProvider>
  );
}