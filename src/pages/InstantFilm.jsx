import React from 'react';
import { Search, User, Heart, ShoppingBag, ChevronDown, Star, Plus, ArrowRight } from 'lucide-react';
import './InstantFilm.css';

const filmTypes = [
  { id: 'i-type', name: 'i-TYPE', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F9c4b08bcd31bbc0339103d965c12073c21e1ee33-2560x2560.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
  { id: '600', name: '600', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F060554f35157b5efe0e6263d2bfaafa5f25a7fe0-2560x2560.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
  { id: 'sx-70', name: 'SX-70', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006004_f34bc572-ae84-40ec-8374-8493cd280f33.png%3Fv%3D1724924062&w=96&q=90' },
  { id: 'go', name: 'GO', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006017_c12587cf-86d7-4d8c-8298-b534678ddaaf.png%3Fv%3D1724924054&w=96&q=90' },
  { id: '8x10', name: '8x10', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006006_8b2c86d0-401a-4e33-b8fc-02109c0c87e0.png%3Fv%3D1725365062&w=96&q=90' },
  { id: 'packs', name: 'PACKS', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F818b6b467e7a6377d6425018068229572d013499-1200x1219.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
];

const products = [
  {
    id: 1,
    title: "Color i-Type Film",
    subtitle: "Battery-free film for modern Polaroid cameras",
    price: "€17.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006021_024b1035-b2c8-47db-8778-085ccc664e04.png%3Fv%3D1724924060&w=640&q=90"],
    type: "single"
  },
  {
    id: 2,
    title: "B&W i-Type Film",
    subtitle: "Battery-free film for modern Polaroid cameras",
    price: "€17.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006003_0b2d90f5-85e2-4152-a143-4feb9cab82b4.png%3Fv%3D1724924060&w=640&q=90"],
    type: "single"
  },
  {
    id: 3,
    badge: "Contains 16 Photos",
    title: "Color i‑Type Golden Moments Film Double Pack",
    subtitle: "Special edition film with gold frames",
    price: "€35.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006001_180d9b88-949c-4776-8536-1945a4d972d2.png%3Fv%3D1724924059&w=640&q=90"],
    type: "bundle"
  },
  {
    id: 4,
    title: "Color i-Type Color Frames Film",
    subtitle: "Battery-free film for modern Polaroid cameras",
    price: "€18.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006019_7a4223f5-27cb-4fd8-82ce-6bb6ceb816af.png%3Fv%3D1724924055&w=640&q=90"],
    type: "single"
  },
  {
    id: 5,
    title: "Color i-Type Black Frame Film",
    subtitle: "Battery-free film for modern Polaroid cameras",
    price: "€18.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0614%2F9075%2F7711%2Ffiles%2FFlip_White_Shadows_V1_2_1200x.png.webp%3Fv%3D1744699204&w=384&q=90"],
    type: "single"
  },
  {
    id: 6,
    badge: "Bundle Savings",
    title: "Color i-Type Film Triple Pack",
    subtitle: "Triple pack of color i-Type film",
    price: "€50.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006000_3_Pack_Version.png%3Fv%3D1725374619&w=640&q=90"],
    type: "bundle"
  },
  {
    id: 7,
    title: "Color 600 Film",
    subtitle: "The original film for vintage Polaroid cameras",
    price: "€19.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006034_58bc9277-0851-4271-91c3-1a3b2d4fbc95.png%3Fv%3D1748445301&w=640&q=90"],
    type: "single"
  },
  {
    id: 8,
    title: "B&W 600 Film",
    subtitle: "The original film for vintage Polaroid cameras",
    price: "€19.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006003_f34bc572-ae84-40ec-8374-8493cd280f33.png%3Fv%3D1724924062&w=3840&q=90"],
    type: "single"
  },
  {
    id: 9,
    badge: "Contains 16 Photos",
    title: "Polaroid Go Color Film Double Pack",
    subtitle: "The world's smallest analog instant film",
    price: "€19.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006017_c12587cf-86d7-4d8c-8298-b534678ddaaf.png%3Fv%3D1724924054&w=3840&q=90"],
    type: "bundle"
  },
  {
    id: 10,
    title: "Color SX-70 Film",
    subtitle: "Lower ASA film for vintage SX-70 cameras",
    price: "€21.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2F006004_f34bc572-ae84-40ec-8374-8493cd280f33.png%3Fv%3D1724924062&w=3840&q=90"],
    type: "single"
  }
];

const InstantFilm = () => {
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
          <h1 className="page-title">Instant Film</h1>

          <div className="camera-type-section">
            <span className="section-label">FILM TYPE</span>
            <div className="category-grid">
              {filmTypes.map((type) => (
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
                  <div className={`image-stack stack-${product.images.length}`}>
                    {product.images.map((img, idx) => (
                      <img key={idx} src={img} alt={product.title} className={`stack-img-${idx}`} />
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
              <h2 className="info-title-inline">Instant <br /> Film</h2>
              <p className="info-description-inline">
                Capture the magic of instant photography on Polaroid Instant Film. 
                Our wide range includes a variety of instant film options for both vintage Polaroid Instant Cameras 
                and the latest Polaroid Instant Cameras. From rich colorful to classic white frames, 
                every photo becomes a timeless keepsake.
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

export default InstantFilm;
