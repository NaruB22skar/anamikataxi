import { useState } from 'react';
import { BookingForm } from './components/BookingForm';
import { BookingModal } from './components/BookingModal';
import { CarFleet } from './components/CarFleet';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PopularRoutes } from './components/PopularRoutes';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhyChooseUs } from './components/WhyChooseUs';
import { STRINGS } from './constants/strings';

function scrollToBookingSection() {
  const target = document.getElementById('book');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [selectedRoute, setSelectedRoute] = useState(
    STRINGS.routesSection.routes[0].name,
  );
  const [selectedCar, setSelectedCar] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const handleSelectRoute = (routeName) => {
    setSelectedRoute(routeName);
    scrollToBookingSection();
  };

  const handleSelectCar = (carName) => {
    setSelectedCar(carName);
    scrollToBookingSection();
  };

  return (
    <div className="app-shell">
      <Navbar />

      <main>
        <Hero onBookClick={scrollToBookingSection} />

        <PopularRoutes
          selectedRoute={selectedRoute}
          onSelectRoute={handleSelectRoute}
        />

        <CarFleet
          selectedCar={selectedCar}
          onSelectCar={handleSelectCar}
        />

        <BookingForm
          selectedRoute={selectedRoute}
          onRouteChange={setSelectedRoute}
          selectedCar={selectedCar}
          onCarChange={setSelectedCar}
          onBookingConfirmed={setConfirmedBooking}
        />

        <WhyChooseUs />

        <FaqSection />

        <ContactSection />
      </main>

      <Footer onSelectRoute={handleSelectRoute} />

      <WhatsAppFloat />

      <BookingModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
      />
    </div>
  );
}
