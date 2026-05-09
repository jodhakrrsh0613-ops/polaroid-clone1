import React from 'react';
import { Search, User, Heart, ShoppingBag, ChevronDown, Star, Plus, ArrowRight } from 'lucide-react';
import './InstantCameras.css';

const cameraTypes = [
  { id: 'flip', name: 'FLIP', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Ff820947f351036b22bd2d37752d0a9a46f0e8517-2200x2200.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
  { id: 'i-2', name: 'I-2', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F31fc06166263d9ba91e3580a168776933ed840b4-2200x2200.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
  { id: 'now-plus', name: 'NOW+', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F9f8183e4542f8d555ce371046daef0ed4a317987-2200x2200.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
  { id: 'now', name: 'NOW', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F85697427d1e7471bf061f3d11ad103c75737eeef-2200x2200.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
  { id: 'go', name: 'GO', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F610eb39d087c6f4b19d5d70c1f8c4a11089788a7-2120x1778.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
  { id: 'sets', name: 'SETS', img: 'https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F818b6b467e7a6377d6425018068229572d013499-1200x1219.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90' },
];

const products = [
  {
    id: 1,
    badge: "Bundle Savings",
    title: "Polaroid Flip Starter Set Special",
    subtitle: "The ultimate easy-to-use instant camera",
    price: "€239.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0614%2F9075%2F7711%2Ffiles%2FFlip_White_Shadows_V1_2_1200x.png.webp%3Fv%3D1744699204&w=384&q=90"],
    type: "bundle"
  },
  {
    id: 2,
    badge: "Bundle Savings",
    title: "Polaroid Flip Starter Set",
    subtitle: "The ultimate easy-to-use instant camera",
    price: "€224.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0614%2F9075%2F7711%2Ffiles%2F006000_7cf3e4f6-254c-4788-b762-81ccfe763fbd_1200x.png.webp%3Fv%3D1738588482&w=384&q=90"],
    type: "bundle"
  },
  {
    id: 3,
    badge: "Bundle Savings",
    title: "Polaroid Flip Travel Set",
    subtitle: "The ultimate easy-to-use instant camera",
    price: "€269.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0614%2F9075%2F7711%2Ffiles%2F006001_ab13e687-2d11-4cc4-b2ec-d56bb09f6ecf_1200x.png.webp%3Fv%3D1738588496&w=384&q=90"],
    type: "bundle"
  },
  {
    id: 4,
    title: "Polaroid Flip Instant Camera",
    subtitle: "The ultimate easy-to-use instant camera",
    price: "€219.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F7e056231135553743948ca7694a00de3a8eb67ec-750x850.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=1080&q=90"],
    type: "single"
  },
  {
    id: 5,
    badge: "Free Film Pack • Bundle Savings",
    title: "Polaroid I-2 Starter Set",
    subtitle: "The pro-grade instant camera engineered for craft",
    price: "€614.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0614%2F9075%2F7711%2Ffiles%2FI2_Shadows_V2_1200x.png.webp%3Fv%3D1738589487&w=384&q=90"],
    type: "bundle"
  },
  {
    id: 6,
    badge: "Free Film Pack • Bundle Savings",
    title: "Polaroid I-2 Travel Set",
    subtitle: "The pro-grade instant camera engineered for craft",
    price: "€649.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fa20180ffdd4352e93ea257e8a27624c5ba97cf56-1600x1600.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=1080&q=90"],
    type: "bundle"
  },
  {
    id: 7,
    badge: "Free Film Pack",
    title: "Polaroid I-2 Instant Camera",
    subtitle: "The pro-grade instant camera engineered for craft",
    price: "€599.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FI2_Shadows_V2.png%3Fv%3D1724849224&w=640&q=90"],
    type: "single"
  },
  {
    id: 8,
    badge: "Bundle Savings",
    title: "Polaroid Now+ Generation 3 Starter Set",
    subtitle: "The classic instant camera plus app connectivity",
    price: "€159.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0614%2F9075%2F7711%2Ffiles%2FNow_Gen3_ArcticBlue_Shadow_2200px_1200x.png.webp%3Fv%3D1741602260&w=384&q=90"],
    type: "bundle"
  },
  {
    id: 9,
    badge: "Bundle Savings",
    title: "Polaroid Now+ Generation 3 Travel Set",
    subtitle: "The classic instant camera plus app connectivity",
    price: "€189.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F1823635351f7f783a63da89b690cce3753795c24-1500x1700.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=1080&q=90"],
    type: "bundle"
  },
  {
    id: 10,
    badge: "Bundle Savings",
    title: "Polaroid Now+ Generation 3 Spectrum Set",
    subtitle: "The classic instant camera plus app connectivity",
    price: "€169.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0614%2F9075%2F7711%2Ffiles%2FNow_Blue__Shadows_V2_9293d206-5cbc-41e6-8371-aac6b0c6227f_1200x.png.webp%3Fv%3D1761916769&w=384&q=90"],
    type: "bundle"
  },
  {
    id: 11,
    title: "Polaroid Now+ Instant Camera Generation 3",
    subtitle: "The classic instant camera plus app connectivity",
    price: "€149.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FNowGen3_Thrasher_Shadow_2200px.png%3Fv%3D1756196985&w=640&q=90"],
    type: "single"
  },
  {
    id: 12,
    badge: "Bundle Savings",
    title: "Polaroid Now Generation 3 Starter Set",
    subtitle: "The classic instant camera",
    price: "€139.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FNowGen3_MOMA_Shadow_2200px.png%3Fv%3D1747651186&w=640&q=90"],
    type: "bundle"
  },
  {
    id: 13,
    badge: "Bundle Savings",
    title: "Polaroid Now Generation 3 Travel Set",
    subtitle: "The classic instant camera",
    price: "€169.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FGo_Blue__Shadows_V1.png%3Fv%3D1770027419&w=640&q=90"],
    type: "bundle"
  },
  {
    id: 14,
    title: "Polaroid Now Instant Camera Generation 2",
    subtitle: "The classic instant camera",
    price: "€99.99",
    rating: 5,
    images: ["https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F85697427d1e7471bf061f3d11ad103c75737eeef-2200x2200.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=96&q=90"],
    type: "single"
  }
];

const InstantCameras = () => {
  const [isVisible, setIsVisible] = React.useState(true);
  const [lastScrollY, setLastScrollY] = React.useState(0);

  React.useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 150) {
          // if scroll down hide the navbar
          setIsVisible(false);
        } else {
          // if scroll up show the navbar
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
                {/* <ShoppingBag size={22} /> */}
                <span className="cart-count">[0]</span>
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="cameras-main">
        <div className="cameras-container">
          <h1 className="page-title">Instant Cameras</h1>

          <div className="camera-type-section">
            <span className="section-label">CAMERA TYPE</span>
            <div className="category-grid">
              {cameraTypes.map((type) => (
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
              <h2 className="info-title-inline">Polaroid Instant <br /> Cameras</h2>
              <p className="info-description-inline">
                Create and remember your lasting memories with Polaroid Instant Cameras.
                Capture and cherish your special moments with instant photos. Browse our wide selection of
                <span className="underlined">Polaroid Now Cameras</span> - all in a classic Polaroid look.
                Our <span className="underlined">Polaroid Go Cameras</span> are the smallest analog instant
                cameras in the world with a built-in selfie mirror, self-timer, and double-exposure modes.
                <span className="underlined">Polaroid Now+ Cameras</span> form our advanced range featuring
                access aperture priority, remote controls, double-exposure and more. Explore
                <span className="underlined">Polaroid I-2 Camera</span> with its built-in manual controls
                and the sharpest-ever Polaroid lens. Don't forget to discover
                <span className="underlined">Polaroid Flip Camera</span> with sonar autofocusing,
                a hyperfocal 4-lens system and our most powerful flash.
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

export default InstantCameras;
