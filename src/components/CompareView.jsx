import React from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';
import './CompareView.css';

const cameras = [
  {
    id: 'i2',
    name: 'Polaroid I-2',
    price: '€699.99',
    colors: ['#ffffff'],
    img: 'https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fpolaroid-l2.c50a0013.png&w=640&q=90',
    features: ['Built-in manual controls', 'Our sharpest-ever lens', 'Designed for craft']
  },
  {
    id: 'nowplus',
    name: 'Polaroid Now +',
    price: '€149.99',
    colors: ['#ffffff', '#000000', '#4b5320'],
    img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FNow__Green__Shadows_V1.png%3Fv%3D1724849743&w=384&q=90',
    features: ['App-connected', 'Comes with 5 lens filters', 'Made for creative freedom']
  },
  {
    id: 'now',
    name: 'Polaroid Now',
    price: '€129.99',
    colors: ['#ffffff', '#000000', '#e60012', '#00a0e9'],
    img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FNow_Blue__Shadows_V2.png%3Fv%3D1761917408&w=384&q=90',
    features: ['Autofocusing lens', 'Classic and iconic', 'Our perfect starter camera']
  },
  {
    id: 'go',
    name: 'Polaroid Go',
    price: '€89.99',
    colors: ['#ffffff', '#000000', '#e60012'],
    img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FGo_Blue__Shadows_V1.png%3Fv%3D1770027419&w=384&q=90',
    features: ['World\'s smallest instant camera', 'Wearable & take anywhere-able', 'For photography on-the-go']
  }
];

const CompareView = () => {
  return (
    <div className="compare-view">
      <div className="compare-content">
        <div className="compare-header">
          <h1>Compare</h1>
          <p>Select two cameras to compare</p>
        </div>

        <div className="compare-grid">
          {cameras.map((camera) => (
            <div key={camera.id} className="compare-card">
              <div className="camera-image-container">
                <div className="compare-checkbox">
                  <div className="check-box-outer">
                    <div className="check-box-inner" />
                  </div>
                  <span className="compare-label">Compare</span>
                </div>
                <img src={camera.img} alt={camera.name} />
              </div>
              
              <div className="camera-details">
                <h3 className="camera-name">{camera.name}</h3>
                <div className="price-row">
                  <span className="camera-price">{camera.price}</span>
                  <div className="color-swatches">
                    {camera.colors.map((color, i) => (
                      <div 
                        key={i} 
                        className="swatch" 
                        style={{ backgroundColor: color, border: color === '#ffffff' ? '1px solid #333' : 'none' }} 
                      />
                    ))}
                  </div>
                </div>
                <div className="features-list">
                  {camera.features.map((feature, i) => (
                    <p key={i}>{feature}</p>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="compare-footer">
        <div className="footer-main-row">
          <div className="footer-left-side">
            <h2 className="footer-heading">We’re here to help.</h2>
            <p className="footer-subtext">
              <a href="#" className="underline-link">Get in touch</a> with our customer service team.
            </p>
            
            <div className="region-dropdown-large">
              <span>Europe & Rest of World, €EUR</span>
              <ChevronDown size={20} />
            </div>
          </div>

          <div className="footer-right-side">
            <div className="footer-links-column">
              <a href="#">Gift Cards</a>
              <a href="#">About Us</a>
              <a href="#">Collaborations</a>
              <a href="#">More Products</a>
              <a href="#">Careers</a>
              <a href="#">Contact Us</a>
            </div>
            <div className="footer-links-column">
              <a href="#">Affiliate Program</a>
              <a href="#">Our Brands</a>
              <a href="#">Polaroid Loyalty Program</a>
              <a href="#">Customer Service</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div className="legal-links-horizontal">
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
          <div className="footer-social-icons">
            {/* Social icons temporarily removed due to import issues */}
          </div>
        </div>
      </footer>
      <div className="help-floating-btn">
        <HelpCircle size={20} />
        <span>Help</span>
      </div>
    </div>
  );
};

export default CompareView;
