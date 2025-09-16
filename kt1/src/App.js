import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import OffersSection from './components/OffersSection';
import ServicesGrid from './components/ServicesGrid';
import RentSection from './components/RentSection';

function App() {
  return (
    <div className="main-root">
      <Header />
      <HeroSection />
      <OffersSection />
      <ServicesGrid />
      <RentSection />
    </div>
  );
}

export default App;
