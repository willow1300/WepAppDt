import React from 'react';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Tokenomics from './components/Tokenomics';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Overview />
      <Tokenomics />
      <Roadmap />
      <Footer />
    </div>
  );
}

export default App;