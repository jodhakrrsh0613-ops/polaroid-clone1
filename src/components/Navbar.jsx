import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Search, User, Heart, Store, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ onTabChange }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hideTopNav, setHideTopNav] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Tabs logic - 3 sets for infinite circularity
  const baseTabs = ['Compare', 'Exhibition', 'Tech specs', 'Discover', 'How to use'];
  const tabs = [...baseTabs, ...baseTabs, ...baseTabs];
  
  // Start at the middle set (index 5-9)
  const [activeTab, setActiveTab] = useState(baseTabs.length + 1); // Start at 'Exhibition' (Middle Set)
  const [translateX, setTranslateX] = useState(0);
  const [useTransition, setUseTransition] = useState(false); // Initially false to prevent auto-scroll on load
  
  const navCenterRef = useRef(null);
  const tabsRef = useRef([]);
  const lastScrollY = useRef(0);
  const isInitialMount = useRef(true);

  // Function to handle tab click
  const handleTabClick = (index) => {
    setActiveTab(index);
    updateTabPosition(index);
    
    // Notify parent if callback exists
    if (onTabChange) {
      onTabChange(baseTabs[index % baseTabs.length]);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 100) {
        setHideTopNav(currentScrollY > lastScrollY.current);
        setIsScrolled(true);
      } else {
        setHideTopNav(false);
        setIsScrolled(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cinematic Centering Function using Transform
  const updateTabPosition = (index, shouldAnimate = true) => {
    if (tabsRef.current[index] && navCenterRef.current) {
      const tab = tabsRef.current[index];
      const container = navCenterRef.current;
      
      // Calculate how much we need to translate to center the tab
      // Translation = (Viewport Center) - (Tab Center)
      const viewportCenter = container.offsetWidth / 2;
      const tabCenter = tab.offsetLeft + (tab.offsetWidth / 2);
      const targetTranslate = viewportCenter - tabCenter;
      
      setUseTransition(shouldAnimate);
      setTranslateX(targetTranslate);
    }
  };

  // Initial centering - INSTANT
  useEffect(() => {
    if (isInitialMount.current) {
      updateTabPosition(activeTab, false);
      isInitialMount.current = false;
    }
  }, [activeTab]);


  // Handle seamless teleportation back to middle set
  const handleTransitionEnd = () => {
    const totalBase = baseTabs.length;
    
    // If we finished animating to Set 1 or Set 3, jump to Set 2 equivalent instantly
    if (activeTab < totalBase || activeTab >= totalBase * 2) {
      const middleIndex = (activeTab % totalBase) + totalBase;
      
      // Teleport instantly
      setUseTransition(false);
      setActiveTab(middleIndex);
      updateTabPosition(middleIndex, false);
    }
  };

  const menuItems = ['What\'s new', 'Instant Cameras', 'Instant Film', 'Printers', 'Accessories', 'Music', 'Developing'];

  return (
    <nav className={`navbar-wrapper ${hideTopNav ? 'top-hidden' : ''} ${isScrolled ? 'scrolled' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
      <div className="top-nav">
        <div className="container nav-container">
          <div className="logo-section">
            <span className="polaroid-logo">polaroid</span>
          </div>
          
          <div className="main-menu desktop-only">
            {menuItems.map((item) => (
              <Link key={item} to={item === "What's new" ? '/whats-new' : item === 'Instant Cameras' ? '/cameras' : item === 'Instant Film' ? '/film' : item === 'Printers' ? '/printers' : item === 'Accessories' ? '/accessories' : item === 'Music' ? '/music' : item === 'Developing' ? '/developing' : '#'}>{item}</Link>
            ))}
          </div>

          <div className="icon-menu">
            <button className="nav-icon-btn desktop-only"><Search size={20} /></button>
            <button className="nav-icon-btn desktop-only"><User size={20} /></button>
            <button className="nav-icon-btn desktop-only"><Heart size={20} /></button>
            <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-menu-overlay ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-content">
          {menuItems.map((item) => (
            <Link key={item} to={item === "What's new" ? '/whats-new' : item === 'Instant Cameras' ? '/cameras' : item === 'Instant Film' ? '/film' : item === 'Printers' ? '/printers' : item === 'Accessories' ? '/accessories' : item === 'Music' ? '/music' : item === 'Developing' ? '/developing' : '#'} onClick={() => setIsMobileMenuOpen(false)}>{item}</Link>
          ))}
          <div className="mobile-icons">
             <Search size={24} />
             <User size={24} />
             <Heart size={24} />
          </div>
        </div>
      </div>

      <div className="bottom-nav">
        <div className="container nav-container">
          <div className="nav-left desktop-only">
            <a href="#" className="partner-stores">
              <Store size={18} /> <span className="partner-text">Partner Stores</span>
            </a>
          </div>
          
          <div className="nav-center-viewport" ref={navCenterRef}>
            <div 
              className={`product-menu-container ${useTransition ? 'cinematic-transition' : ''}`}
              style={{ transform: `translateX(${translateX}px)` }}
              onTransitionEnd={handleTransitionEnd}
            >
              <div className="product-menu">
                {tabs.map((tab, index) => {
                  const isActive = activeTab % baseTabs.length === index % baseTabs.length;
                  return (
                    <a 
                      key={`${tab}-${index}`}
                      ref={(el) => (tabsRef.current[index] = el)}
                      href="#" 
                      className={isActive ? 'active' : ''}
                      onClick={(e) => {
                        e.preventDefault();
                        handleTabClick(index);
                      }}
                    >
                      {tab}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="nav-right">
            <button className="buy-btn-small">Buy</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
