import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import FeatureSection from './components/FeatureSection'
import NarrativeScroll from './components/NarrativeScroll'
import InstantCameras from './pages/InstantCameras'
import InstantFilm from './pages/InstantFilm'
import InstantPrinters from './pages/InstantPrinters'
import InstantAccessories from './pages/InstantAccessories'
import InstantMusic from './pages/InstantMusic'
import InstantDeveloping from './pages/InstantDeveloping'
import InstantWhatsNew from './pages/InstantWhatsNew'
import CompareView from './components/CompareView'
import TechSpecsView from './components/TechSpecsView'
import ExhibitionView from './components/ExhibitionView'
import HowToUseView from './components/HowToUseView'
import apertureImg from './assets/aperture.png'
import './App.css'

const LandingPage = () => (
  <NarrativeScroll>
    <FeatureSection 
      subtitle="Precision Engineering"
      title="Aperture Mode"
      image={apertureImg}
      description="The first Polaroid camera with built-in manual controls. Take creative charge of your depth of field with seven aperture settings, from f/8 to f/64."
    />

    <FeatureSection 
      subtitle="Optical Excellence"
      title="The Sharpest Lens"
      image={apertureImg}
      description="A three-lens system with autofocus, designed to provide the sharpest images ever seen in a Polaroid analog instant camera."
      reverse
    />

    <section className="cta-section">
      <div className="container fade-in">
        <h2 className="cta-title">OWN THE MOMENT</h2>
        <p className="cta-text">Experience the evolution of analog photography.</p>
        <button className="buy-btn-large">Buy Polaroid I2 Now</button>
      </div>
    </section>

    <footer className="footer">
      <div className="container">
        <p className="footer-logo">POLAROID</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
        </div>
        <p className="copyright">© 2024 Polaroid. All rights reserved.</p>
      </div>
    </footer>
  </NarrativeScroll>
);

function App() {
  const [activeView, setActiveView] = React.useState('Exhibition');
  const location = useLocation();

  const handleTabChange = (tab) => {
    setActiveView(tab);
  };

  const isHome = location.pathname === '/';

  const renderHomeView = () => {
    if (activeView === 'Compare') return <CompareView />;
    if (activeView === 'Tech specs') return <TechSpecsView />;
    if (activeView === 'Exhibition') return <ExhibitionView />;
    if (activeView === 'How to use') return <HowToUseView />;
    return <LandingPage />;
  };

  return (
    <div className="app">
      {isHome && <Navbar onTabChange={handleTabChange} />}
      <Routes>
        <Route path="/" element={renderHomeView()} />
        <Route path="/cameras" element={<InstantCameras />} />
        <Route path="/film" element={<InstantFilm />} />
        <Route path="/printers" element={<InstantPrinters />} />
        <Route path="/accessories" element={<InstantAccessories />} />
        <Route path="/music" element={<InstantMusic />} />
        <Route path="/developing" element={<InstantDeveloping />} />
        <Route path="/whats-new" element={<InstantWhatsNew />} />
      </Routes>
    </div>
  );
}

export default App;
