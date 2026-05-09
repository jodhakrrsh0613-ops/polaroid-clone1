import React from 'react';
import { Search, User, Heart, ShoppingBag, ChevronDown, Star, Plus, ArrowRight } from 'lucide-react';
import './InstantAccessories.css';

const accessoryTypes = [
  { id: 'straps', name: 'Straps', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fc3f544a15363bc057264b8225641cd4e74ea441f-2560x2560.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
  { id: 'bags', name: 'Camera Bags', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F338b164ca362712aa6f8d386737725e9dbcd8bf5-2048x2048.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
  { id: 'albums', name: 'Albums', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F9d93be09d8e78479f7b28a742fa1f50f9b3de6f8-2560x2560.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
  { id: 'frames', name: 'Frames', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F54305aaec98d3a2de6b1a48aa5f8ff295ca0d041-2560x2560.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
  { id: 'go', name: 'Go Accessories', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fceb72c0bb225752b996071b2c680cb198d7f1c81-2560x2560.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
  { id: 'filters', name: 'Filters', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F3e68984e6d7ff67e55a8293218ef1ba540e2c880-3000x3000.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
  { id: 'apparel', name: 'Apparel', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F876deabdd83c531caea85440c95651fdc8f4f6e5-2560x2560.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
  { id: 'others', name: 'Others', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F610eb39d087c6f4b19d5d70c1f8c4a11089788a7-2120x1778.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90' },
];

const products = [
  {
    id: 1,
    title: "Premium Shoulder Strap",
    subtitle: "A premium leather strap for your Polaroid camera",
    price: "€34.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006275-PremiumShoulderStrap_Rolled.png%3Fv%3D1697441397&w=3840&q=90"]
  },
  {
    id: 2,
    title: "Polaroid Go Adjustable Camera Strap",
    subtitle: "Adjustable strap for your Polaroid Go",
    price: "€17.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Fproducts%2F006163_polaroid_go_camera_strap_white.png%3Fv%3D1626166269&w=3840&q=90"]
  },
  {
    id: 3,
    title: "Camera Flat Strap",
    subtitle: "Flat woven strap for everyday use",
    price: "€12.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2Fimage_flat-polaroid-camera-strap_rainbow-black_006055_rolled.png%3Fv%3D1736431047&w=3840&q=90"]
  },
  {
    id: 4,
    title: "Shoulder Strap",
    subtitle: "Classic shoulder strap for all cameras",
    price: "€24.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006275-PremiumShoulderStrap_Rolled.png%3Fv%3D1697441397&w=3840&q=90"]
  },
  {
    id: 5,
    title: "Polaroid Go Wrist Strap",
    subtitle: "Secure wrist strap for your Go camera",
    price: "€9.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Fproducts%2F006163_polaroid_go_camera_strap_white.png%3Fv%3D1626166269&w=3840&q=90"]
  },
  {
    id: 6,
    title: "Camera Strap - Rainbow",
    subtitle: "Iconic rainbow pattern strap",
    price: "€9.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2Fimage_flat-polaroid-camera-strap_rainbow-black_006055_rolled.png%3Fv%3D1736431047&w=3840&q=90"]
  },
  {
    id: 7,
    title: "Polaroid Go Camera Clip",
    subtitle: "Clip your Go camera anywhere",
    price: "€10.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Fproducts%2F006163_polaroid_go_camera_strap_white.png%3Fv%3D1626166269&w=3840&q=90"]
  },
  {
    id: 8,
    title: "Spectrum Box Camera Bag",
    subtitle: "Spacious bag for your camera and film",
    price: "€39.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006289_PolaroidBoxCameraBag_Black_2048px_5.png%3Fv%3D1724052939&w=3840&q=90"]
  },
  {
    id: 9,
    title: "Polaroid All Weather Sling Bag",
    subtitle: "Weatherproof bag for on-the-go shooting",
    price: "€39.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006289_PolaroidBoxCameraBag_Black_2048px_5.png%3Fv%3D1724052939&w=3840&q=90"]
  },
  {
    id: 10,
    title: "Premium Case for Polaroid Cameras",
    subtitle: "High-quality leather case for protection",
    price: "€69.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006110_2x3_Case_Product_and_Case_Top_View_01_3000Px.png%3Fv%3D1761226283&w=3840&q=90"]
  },
  {
    id: 11,
    title: "Polaroid Now Spectrum Camera Bag",
    subtitle: "Sleek bag for your Polaroid Now",
    price: "€24.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006289_PolaroidBoxCameraBag_Black_2048px_5.png%3Fv%3D1724052939&w=3840&q=90"]
  },
  {
    id: 12,
    title: "Polaroid Go Camera Bag",
    subtitle: "Compact bag for your Polaroid Go",
    price: "€29.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006289_PolaroidBoxCameraBag_Black_2048px_5.png%3Fv%3D1724052939&w=3840&q=90"]
  }
];

const InstantAccessories = () => {
  const [isVisible, setIsVisible] = React.useState(true);
  const [lastScrollY, setLastScrollY] = React.useState(0);

  React.useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 150) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <div className={`cameras-page ${!isVisible ? 'nav-hidden' : ''}`}>
      {/* Top Promo Banner */}
      <div className="promo-banner">
        <div className="promo-text">Become a Polaroid Member to get 10% off your first order</div>
        <div className="promo-text">Free Standard Shipping over €95</div>
        <div className="promo-text promo-dropdown">
          Order Now Pay Later with Klarna <ChevronDown size={14} />
        </div>
        <div className="promo-lang">IN • EN <ChevronDown size={14} /></div>
      </div>

      {/* Primary Header */}
      <header className="cameras-header">
        <div className="header-container">
          <nav className="header-nav left">
            <a href="#">Cameras</a>
            <a href="#">Specials</a>
            <a href="#">Film</a>
            <a href="#">Printers</a>
            <a href="#">Accessories</a>
          </nav>

          <div className="header-logo">
            <span className="logo-text">polaroid</span>
          </div>

          <nav className="header-nav right">
            <a href="#">Journal</a>
            <a href="#">Education</a>
            <a href="#">Apps</a>
            <a href="#">Support</a>
            <div className="header-icons">
              <User size={22} />
              <Search size={22} />
              <div className="cart-icon">
                <span className="cart-count">[0]</span>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="cameras-main">
        <div className="cameras-container">
          <h1 className="page-title">Accessories</h1>

          <div className="camera-type-section">
            <span className="section-label">ACCESSORY TYPE</span>
            <div className="category-grid">
              {accessoryTypes.map((type) => (
                <div key={type.id} className="category-item">
                  <div className="img-box">
                    <img src={type.img} alt={type.name} />
                  </div>
                  <span className="category-name">{type.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid Section */}
        <div className="product-grid-wrapper">
          <div className="grid-controls">
            <div className="action-buttons-top">
              <button className="action-btn product-finder">PRODUCT FINDER</button>
              <button className="action-btn filters">FILTERS • 0</button>
              <button className="action-btn compare">COMPARE</button>
            </div>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-area">
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                  <div className="image-stack">
                    {product.images.map((img, idx) => (
                      <img key={idx} src={img} alt={product.title} />
                    ))}
                  </div>
                  <div className="card-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="black" strokeWidth={0} />
                    ))}
                  </div>
                </div>

                <div className="product-info-area">
                  <div className="info-left">
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-subtitle">{product.subtitle}</p>
                  </div>
                  <div className="info-right">
                    <span className="product-price">{product.price}</span>
                    <button className="add-to-bag">
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Info Section */}
        <section className="cameras-info-section">
          <div className="info-content-wrapper">
            <div className="info-text-block">
              <h2 className="info-title-inline">Polaroid <br /> Accessories</h2>
              <p className="info-description-inline">
                Enhance your Polaroid photography with our comprehensive range of Polaroid Accessories. 
                From camera straps and bags to albums and frames, find everything you need to unlock your creative potential.
              </p>
            </div>
            <div className="info-link">
              <a href="#">FIND MORE INSPIRATION <ArrowRight size={16} /></a>
            </div>
          </div>
        </section>

        {/* Footer Section */}
        <footer className="cameras-footer">
          <div className="footer-top">
            <div className="footer-left-col">
              <div className="footer-logo-main">polaroid</div>
              <div className="newsletter-box">
                <h3>Join our newsletter.</h3>
                <p>Sign up to our newsletter to stay up to date on all things Polaroid.</p>
                <button className="signup-btn">SIGN UP</button>
              </div>
            </div>

            <div className="footer-links-grid">
              <div className="footer-link-col">
                <h4>About</h4>
                <ul>
                  <li><a href="#">Careers</a></li>
                  <li><a href="#">Affiliate Program</a></li>
                  <li><a href="#">All Policies</a></li>
                </ul>
                <div className="spacer-mobile" />
                <h4>Cameras</h4>
                <ul>
                  <li><a href="#">All Cameras</a></li>
                  <li><a href="#">I-2 Cameras</a></li>
                  <li><a href="#">Flip Cameras</a></li>
                  <li><a href="#">Now+ Cameras</a></li>
                  <li><a href="#">Now Cameras</a></li>
                  <li><a href="#">Go Cameras</a></li>
                </ul>
              </div>

              <div className="footer-link-col">
                <h4>Support</h4>
                <ul>
                  <li><a href="#">Contact</a></li>
                  <li><a href="#">FAQ's</a></li>
                  <li><a href="#">Orders & Returns</a></li>
                </ul>
                <div className="spacer-mobile" />
                <h4>Film</h4>
                <ul>
                  <li><a href="#">All Film</a></li>
                  <li><a href="#">i-Type Film</a></li>
                  <li><a href="#">600 Film</a></li>
                  <li><a href="#">Go Film</a></li>
                  <li><a href="#">SX-70 Film</a></li>
                </ul>
              </div>

              <div className="footer-link-col">
                <h4>Social</h4>
                <ul>
                  <li><a href="#">Instagram</a></li>
                  <li><a href="#">TikTok</a></li>
                  <li><a href="#">Youtube</a></li>
                </ul>
                <div className="spacer-mobile" />
                <h4>Extras</h4>
                <ul>
                  <li><a href="#">Accessories</a></li>
                  <li><a href="#">Education</a></li>
                  <li><a href="#">Journal</a></li>
                  <li><a href="#">Download Android app</a></li>
                  <li><a href="#">Download Apple app</a></li>
                  <li><a href="#">Flip Store Locator</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="payment-methods">
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F61a3e18135d93183f06a8dfa0b8cf7e11dd9715c-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=48&q=90" alt="Mastercard" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F1e92db4ad2af1854ca48091ad7d11223252c75d1-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=64&q=90" alt="Visa" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F5277e759b1e1be5d04f407e0c674f17a64f75a40-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=64&q=90" alt="Amex" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F77248d94a50e00b61b499f5ca5c3810598d0288d-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=64&q=90" alt="Klarna" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F63411248dc074c537b913ef76dc85f690ab83493-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=48&q=90" alt="Apple Pay" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F08c466fe589c0b2e16278e8cba75e1e79c70bbe7-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=64&q=90" alt="GPay" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fddf7be444f811bf5ac706bf6b1ac50a67aff08ed-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=64&q=90" alt="Sofort" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fdeb859079e9b3d96cb22e53567a9a1874d11aaf7-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=48&q=90" alt="Amazon" className="payment-icon" />
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F665805a55f1a945522463b9a6df094d4c7ca299b-152x152.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=48&q=90" alt="Ideal" className="payment-icon" />
            </div>
            <div className="footer-actions">
              <button className="footer-action-btn">LOGIN</button>
              <button className="footer-action-btn member-btn">BECOME A MEMBER</button>
            </div>
          </div>
          <div className="footer-legal">
            <div className="legal-left">
              <span>© Polaroid 2026. All rights reserved</span>
              <span className="legal-separator">|</span>
              <nav className="legal-links">
                <a href="#">Terms of Purchase</a>
                <a href="#">Terms of Use</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Cookie Policy</a>
                <a href="#">Accessibility</a>
                <a href="#">Sitemap</a>
              </nav>
            </div>
            <div className="legal-right">
              <span className="region-picker">IN · EN <span className="arrow-down">⌄</span></span>
            </div>
          </div>
        </footer>

        {/* Help Button */}
        <div className="help-button">
          <button><span className="help-icon">?</span> Help</button>
        </div>
      </main>
    </div>
  );
};

export default InstantAccessories;
