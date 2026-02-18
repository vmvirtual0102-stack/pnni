import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import KitsSection from './components/KitsSection';
import SupportButton from './components/SupportButton';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

function App() {
  return (
    <div className="min-h-screen bg-bg relative font-sans">
      <Navbar />
      <main>
        <Hero />
        <KitsSection />
      </main>
      <Footer />
      <CartDrawer />
      <SupportButton />
    </div>
  );
}

export default App;
