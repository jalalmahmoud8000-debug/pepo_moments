
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Packages from './components/Packages';
import Personalization from './components/Personalization';
import WhyUs from './components/WhyUs';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AIAdvisor from './components/AIAdvisor';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const openBooking = (pkgName?: string) => {
    if (pkgName) setSelectedPackage(pkgName);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPackage(null);
  };

  return (
    <div className="relative min-h-screen">
      <Header onOrderClick={() => openBooking()} />
      <main>
        <Hero onOrderClick={() => openBooking()} />
        <ProblemSolution />
        <Packages onSelectPackage={openBooking} />
        <Personalization />
        <WhyUs />
        <AIAdvisor />
        <FinalCTA onOrderClick={() => openBooking()} />
      </main>
      <Footer />

      {isModalOpen && (
        <BookingModal 
          isOpen={isModalOpen} 
          onClose={closeModal} 
          preSelectedPackage={selectedPackage} 
        />
      )}
    </div>
  );
};

export default App;
