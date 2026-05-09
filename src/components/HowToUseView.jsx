import React, { useState } from 'react';
import './HowToUseView.css';

const baseModes = [
  { id: 'aperture', name: 'Aperture', icon: '○', image: 'https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.59395815.jpg&w=640&q=90' },
  { id: 'shutter', name: 'Shutter', icon: '⏲', image: 'https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.5cc9056f.jpg&w=640&q=90' },
  { id: 'manual', name: 'Manual', icon: 'M', image: 'https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.a9a50e7a.jpg&w=640&q=90' },
  { id: 'multiple', name: 'Multiple', icon: '⧉', image: 'https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.d7bc16de.jpg&w=640&q=90' },
  { id: 'timer', name: 'Timer', icon: '⏱', image: 'https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.c5b5560c.jpg&w=640&q=90' },
  { id: 'autofocus', name: 'Auto', icon: 'A', image: 'https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.742ec749.jpg&w=640&q=90' }
];

const HowToUseView = () => {
  const modes = [...baseModes, ...baseModes, ...baseModes];
  const [activeTab, setActiveTab] = React.useState(baseModes.length); // Start at index 5 (Aperture of Set 2)
  const [translateX, setTranslateX] = React.useState(0);
  const [useTransition, setUseTransition] = React.useState(false);
  
  const navCenterRef = React.useRef(null);
  const tabsRef = React.useRef([]);
  const activeTabRef = React.useRef(activeTab);

  const updateTabPosition = (index, shouldAnimate = true) => {
    if (tabsRef.current[index] && navCenterRef.current) {
      const tab = tabsRef.current[index];
      const container = navCenterRef.current;
      
      const viewportCenter = container.offsetWidth / 2;
      const tabCenter = tab.offsetLeft + (tab.offsetWidth / 2);
      const targetTranslate = viewportCenter - tabCenter;
      
      setUseTransition(shouldAnimate);
      setTranslateX(targetTranslate);
    }
  };

  React.useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  React.useEffect(() => {
    // High-fidelity initial centering
    const timer = setTimeout(() => {
      updateTabPosition(activeTab, false);
    }, 50);
    
    const handleResize = () => updateTabPosition(activeTabRef.current, false);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  const handleTabClick = (index) => {
    setActiveTab(index);
    updateTabPosition(index, true); // Production-grade smooth scroll
  };

  const handleTransitionEnd = () => {
    const totalBase = baseModes.length;
    if (activeTab < totalBase || activeTab >= totalBase * 2) {
      const middleIndex = (activeTab % totalBase) + totalBase;
      setUseTransition(false);
      setActiveTab(middleIndex);
      updateTabPosition(middleIndex, false);
    }
  };

  const activeModeData = modes[activeTab];

  const craftTips = [
    { name: "Lou Noble", topic: "Instantly incredible portraits", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.854bf71f.jpg&w=640&q=90" },
    { name: "Rachael Baez", topic: "Layer-up with multiple exposures", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Flayer-up-multiple-exposures.f0a14525.jpg&w=640&q=90" },
    { name: "Nakai Akio", topic: "Warp time with long exposure", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.a9a50e7a.jpg&w=640&q=90" },
    { name: "Marqel Allen", topic: "Play with natural light", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fplay-natural-light.a1010a30.jpg&w=640&q=90" },
    { name: "Barbara Schieb", topic: "Experiment with light painting", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexperiment-light-painting.3dc049eb.jpg&w=640&q=90" },
    { name: "Chris Sim", topic: "Boost light with flash", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fboost-light-with-flash.44966033.jpg&w=640&q=90" },
    { name: "Terry Karboski", topic: "Set the scene for landscape & architecture", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fscene-landscape-architecture.1501623d.jpg&w=640&q=90" },
    { name: "Jamie Swick", topic: "Create focus using depth of field", image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.59395815.jpg&w=640&q=90" }
  ];

  return (
    <div className="how-to-use-view">
      {/* Hero Section */}
      <section className="how-to-hero">
        <div className="hero-content">
          <h1>Get to know the I-2</h1>
          <p>Use our interactive tool to try out the I-2’s six different camera modes, and explore in depth how to use them through our How-to videos and curated tips.</p>
          <div className="hero-actions">
            <button className="action-btn-black">
              <span className="icon">▶</span> Watch how to
            </button>
            <button className="action-btn-black">
              <span className="icon">▤</span> Tips & How to's
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Selector Section */}
      <section className="interactive-selector-section">
        <div className="selector-container">
          <div className="preview-area">
            <div className="polaroid-preview-frame">
              <img src={activeModeData.image} alt={activeModeData.name} key={activeModeData.id} className="slide-image" />
            </div>
          </div>
          
          <div className="controls-area" ref={navCenterRef}>
            <div 
              className={`mode-icons-container ${useTransition ? 'cinematic-transition' : ''}`}
              style={{ transform: `translateX(${translateX}px)` }}
              onTransitionEnd={handleTransitionEnd}
            >
              <div className="mode-icons">
                {modes.map((mode, index) => {
                  const isActive = activeTab % baseModes.length === index % baseModes.length;
                  return (
                    <button 
                      key={`${mode.id}-${index}`} 
                      ref={(el) => (tabsRef.current[index] = el)}
                      className={`mode-icon-btn ${isActive ? 'active' : ''}`}
                      onClick={() => handleTabClick(index)}
                    >
                      <span className="icon-symbol">{mode.icon}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="dial-wrapper">
              <div className="dial-indicator"></div>
              <div className="dial-ticks">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div key={i} className={`tick ${i % 5 === 0 ? 'large' : ''}`}></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mode Detail Section */}
      <section className="mode-detail-section">
        <div className="container">
          <div className="mode-text" key={activeModeData.id}>
            <h2 className="fade-text">{activeModeData.name}</h2>
            <p className="fade-text">{activeModeData.name === 'Manual' 
              ? 'Manual mode gives you complete control over your I-2, allowing you to adjust both aperture and shutter speed. Find an aperture/shutter speed combination that you love? Great. Download the Polaroid app to save it as a favorite setting.'
              : `${activeModeData.name} mode optimizes your I-2 for the perfect shot. Explore the possibilities with our premium lens and built-in controls.`}</p>
            <div className="mode-actions fade-text">
              <a href="#" className="video-link">How to use {activeModeData.name} mode</a>
              <a href="#" className="tips-link">Tips & How tos</a>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Tips Grid */}
      <section className="craft-grid-section">
        <div className="container">
          <h2 className="grid-title">Sharpen your I-2 craft</h2>
          <div className="craft-grid">
            {craftTips.map((tip, index) => (
              <div key={index} className="craft-item">
                <div className="craft-image-wrapper">
                  <img src={tip.image} alt={tip.name} />
                  <div className="play-overlay">▶</div>
                </div>
                <div className="craft-info">
                  <h4>{tip.name}</h4>
                  <h3>{tip.topic}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="extra-videos-grid">
            <div className="video-item large">
               <div className="video-thumb">
                 <img src="https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Funboxing-polaroid-i2-camera.e6aec4ee.jpg&w=1200&q=90" alt="Unboxing" />
               </div>
               <h3>Unboxing the Polaroid I-2 camera</h3>
            </div>
            <div className="video-item large">
               <div className="video-thumb">
                 <img src="https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fafter-care.f269d921.jpg&w=1200&q=90" alt="After care" />
               </div>
               <h3>Polaroid I-2 after care</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Footer Section */}
      <section className="exhibition-footer-info">
        <div className="container">
          <div className="footer-top-row">
            <div className="footer-support-left">
              <h2>We’re here to help.</h2>
              <p>
                <a href="#" className="underline-link">Get in touch</a> with our customer service team.
              </p>
              <div className="region-selector">
                <span>Europe & Rest of World, €EUR</span>
                <span className="chevron">▼</span>
              </div>
            </div>
            <div className="footer-links-right">
              <div className="links-column">
                <a href="#">Gift Cards</a>
                <a href="#">About Us</a>
                <a href="#">Collaborations</a>
                <a href="#">More Products</a>
                <a href="#">Careers</a>
                <a href="#">Contact Us</a>
              </div>
              <div className="links-column">
                <a href="#">Affiliate Program</a>
                <a href="#">Our Brands</a>
                <a href="#">Polaroid Loyalty Program</a>
                <a href="#">Customer Service</a>
              </div>
            </div>
          </div>

          <div className="legal-footer">
            <div className="legal-links-wrap">
              <div className="legal-links">
                <a href="#">Terms of Use Website</a>
                <a href="#">Online Purchase Conditions</a>
                <a href="#">Review Terms & Conditions</a>
                <a href="#">Product Recalls</a>
                <a href="#">US Social Responsibility</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Cookie Policy</a>
                <a href="#">Content Sharing Policy</a>
                <a href="#">Accessibility</a>
                <a href="#">Gift Card Conditions</a>
                <a href="#">Loyalty Terms</a>
                <a href="#">Film Subscription Terms</a>
                <a href="#">Warranty Policy</a>
                <a href="#">Polaroid Sale</a>
              </div>
              <div className="social-links">
                <a href="#">X</a>
                <a href="#">IG</a>
                <a href="#">YT</a>
              </div>
            </div>
            <div className="copyright-line">
              <span>©2026 Polaroid. All rights reserved.</span>
            </div>
          </div>
        </div>
        <div className="floating-help-btn">
          <span>?</span> Help
        </div>
      </section>
    </div>
  );
};

export default HowToUseView;
