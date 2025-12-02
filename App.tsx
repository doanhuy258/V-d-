import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { ProductShowcase } from './components/ProductShowcase';
import { SaleBanner } from './components/SaleBanner';
import { LeadForm } from './components/LeadForm';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="antialiased min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Features />
        <SaleBanner />
        <ProductShowcase />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;