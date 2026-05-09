import React, { useEffect, useState, useRef } from 'react';
import './ExhibitionView.css';

// Sample data based on user prompt
const photographers = [
  "Max Siedentopf", "Rachael Baez", "Marqel Allen", "Coco Capitán", "Nakai Akio",
  "Rachael Baez", "Rachael Baez", "Max Siedentopf", "Jamie Swick", "Marqel Allen",
  "Mia Moran", "Kotori Kawashima", "Coco Capitán", "Coco Capitán", "Coco Capitán"
];

const placeholderImages = [
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmax-siedentopf-selection-10.68618a2d.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.e261bddc.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.4c894765.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcoco-capitan-selection-12.76e5fdfb.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.51b8ccb7.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-3.551db4c2.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-2.7ef82e31.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmax-siedentopf-selection-07.cfcb2f10.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-2.51e6c9c4.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-2.59395815.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmia-moran-selection-02.a04ca6f5.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fkotori-selection-07.35664d33.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcoco-capitan-selection-05.49d0bd7f.jpg&w=384&q=90",
  // New images from the latest prompt
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-3.e06ed0a4.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-2.1f5221e4.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmia-moran-selection-03.dd828a2f.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-3.5cc9056f.jpg&w=640&q=90"
];

const finalGalleryImages = [
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-3.d7bc16de.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcoco-capitan-selection-10.11067771.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fkotori-selection-11.ca6fee7e.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmax-siedentopf-selection-11.cbfcca54.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmax-siedentopf-selection-08.60591674.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-1.854bf71f.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmia-moran-selection-01.8e1e08c4.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcoco-capitan-selection-02.c663709a.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-2.7f6e6c49.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fexample-2.0d7d7738.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcoco-capitan-selection-11.56f5680f.jpg&w=640&q=90",
  "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fkotori-selection-03.6611c190.jpg&w=640&q=90"
];

// Highlight texts based on the prompt
const inFocusBlocks = [
  {
    afterIndex: 11,
    name: "Max Siedentopf",
    description: "A creative polymath, Max Siedentopf’s approach to craft celebrates the accidental, the unconventional, and the imperfect.",
    image: "https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fmax-siedentopf-selection-07.cfcb2f10.jpg&w=640&q=90"
  }
];

const ExhibitionView = () => {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate scatter progress based on scroll position (0 to 1)
  const maxScroll = 800; // Slower, more deliberate animation
  const progress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

  // Math for 4 stacked polaroids to spread outward into a line
  const getStackedStyle = (index) => {
    // Initial random-looking rotations and slight offsets
    const initialRotations = [-6, 3, -2, 5];
    const initialX = [-10, 5, 10, -5];
    const initialY = [5, -10, 5, -5];

    // Final positions when spread out into a line
    const spacing = 320; 
    const spreadX = (index - 1.5) * spacing; 
    
    // Organic, slightly messy positions like the SS
    const spreadYOffsets = [-15, 10, -5, 20];
    const spreadRotations = [-4, 3, -2, 5];
    
    const spreadY = spreadYOffsets[index]; 
    const spreadRot = spreadRotations[index]; 

    const currentX = initialX[index] + (spreadX - initialX[index]) * progress;
    const currentY = initialY[index] + (spreadY - initialY[index]) * progress;
    const currentRot = initialRotations[index] + (spreadRot - initialRotations[index]) * progress;
    
    return {
      transform: `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px)) rotate(${currentRot}deg)`,
      zIndex: 4 - index
    };
  };

  return (
    <div className="exhibition-view">
      
      {/* Hero Section with Sticky Spread Animation */}
      <section className="exhibition-hero" ref={heroRef}>
        <div className="hero-sticky-container">
          <div className="exhibition-header" style={{ transform: `translateY(${-progress * 50}px)`, opacity: 1 - progress * 1.2 }}>
            <h1>I-2 Exhibition</h1>
            <p>15 photographers from around the world. 15 unique explorations of the Polaroid I-2.</p>
          </div>

          <div className="polaroid-stack">
            {[0, 1, 2, 3].map((i) => (
              <div 
                key={i} 
                className="stacked-photo-frame"
                style={getStackedStyle(i)}
              >
                <div className="photo-inner">
                  <img src={placeholderImages[i]} alt={`Exhibition preview ${i}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Masonry Gallery */}
      <section className="exhibition-gallery-section">
        <div className="gallery-container">
          <div className="gallery-masonry">
            {photographers.map((name, index) => {
              
              // Check if we need to insert an "In Focus" block after this item
              const inFocusData = inFocusBlocks.find(b => b.afterIndex === index);
              
              // Apply random-looking rotation to each gallery item
              const rotations = [-2, 1.5, -1, 2.5, -3, 2, -1.5, 3];
              const rotation = rotations[index % rotations.length];

              return (
                <React.Fragment key={`gallery-item-${index}`}>
                  <div className="gallery-item" style={{ transform: `rotate(${rotation}deg)` }}>
                    <div className="polaroid-frame">
                      <div className="polaroid-image-area">
                        <img src={placeholderImages[index]} alt={`By ${name}`} loading="lazy" />
                      </div>
                    </div>
                  </div>

                  {inFocusData && (
                    <div className="gallery-item in-focus-item" style={{ transform: `rotate(${(rotation * -0.8).toFixed(1)}deg)` }}>
                      <div className="in-focus-content">
                        {inFocusData.image && (
                          <div className="in-focus-image">
                            <img src={inFocusData.image} alt={inFocusData.name} />
                          </div>
                        )}
                        <h4>In Focus</h4>
                        <h2>{inFocusData.name}</h2>
                        <p>{inFocusData.description}</p>
                        <a href="#" className="story-link">See {inFocusData.name.includes('Siedentopf') || inFocusData.name.includes('Kawashima') ? 'his' : 'her'} I-2 story</a>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Artist Section - Coco Capitán */}
      <section className="featured-artist-section">
        <div className="featured-container">
          <div className="featured-left">
            <div className="featured-image-stack">
              <div className="featured-frame frame-3"></div>
              <div className="featured-frame frame-2"></div>
              <div className="featured-frame frame-1">
                <img src="https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcoco-capitan-selection-05.49d0bd7f.jpg&w=640&q=90" alt="Coco Capitán Featured" />
              </div>
            </div>
          </div>
          <div className="featured-right">
            <div className="featured-content">
              <span className="in-focus-tag">In Focus</span>
              <h2 className="artist-stylized-name">COCO CAPITÁN</h2>
              <p className="artist-description">
                A breaker of forms, Coco Capitán’s craft is moored in chaos and unexpected beauty.
              </p>
              <a href="#" className="see-story-cta">
                <span className="eye-icon">👁</span> See her I-2 story
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Final Gallery Section - 12 Images */}
      <section className="exhibition-final-gallery-section">
        <div className="gallery-container">
          <div className="gallery-masonry">
            {finalGalleryImages.map((imageUrl, index) => {
              // Same rotated aesthetic as above
              const rotations = [1.5, -2, 2.5, -1, 3, -1.5, 2, -3, 1, -2.5, 2, -1.5];
              const rotation = rotations[index % rotations.length];
              
              return (
                <div key={`final-${index}`} className="gallery-item" style={{ transform: `rotate(${rotation}deg)` }}>
                  <div className="polaroid-frame">
                    <div className="polaroid-image-area">
                      <img src={imageUrl} alt={`Exhibition ${index}`} loading="lazy" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="exhibition-final-cta">
        <div className="cta-content">
          <h2>Made for the Imperfectionists</h2>
          <div className="cta-button-group">
            <button className="buy-button">Buy now €699,99</button>
            <a href="#" className="compare-link">→ Compare</a>
          </div>
        </div>
        <div className="cta-camera-image">
          <img src="https://i2-camera.polaroid.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcamera.befd6088.png&w=828&q=90" alt="Polaroid I-2 Camera" />
        </div>
      </section>

      {/* Support & Footer Links Section */}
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
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-youtube"></i></a>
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

export default ExhibitionView;
