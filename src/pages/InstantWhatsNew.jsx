import React from 'react';
import { Search, User, ChevronDown } from 'lucide-react';
import './InstantWhatsNew.css';

const InstantWhatsNew = () => {
  return (
    <div className="whats-new-page">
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
      <header className="whats-new-header">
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
      <main className="whats-new-main">
        <article className="article-container">
          <div className="article-meta">Published on September 8, 2024</div>
          <h1 className="article-title">Real life is a pain in the ass. That’s why it’s worth it.</h1>
          
          <div className="hero-section-flex">
            <div className="article-hero-image">
              <img src="https://cdn.sanity.io/images/ieogcuy1/production/db7ca06dd1576d78471fbe0e459a5619517d4d5c-721x1152.jpg" alt="Collage of Polaroid pictures" />
            </div>

            <div className="article-intro-side">
              <p>Digitization has made everything too convenient – from lunch, to a lift, to love itself. But only by going through physical, painful, slow and frustrating moments, can we experience the true beauty of real life.</p>
              <p>Real life—like analog photography—is challenging and rewarding.</p>
              <p>To prove it, we asked photographers from around the world to document the challenging realities they face in order to live their awe-inspiring lives. And whether they’d change a thing (hint: they wouldn’t).</p>
            </div>
          </div>

          {/* CJ Harvey Section */}
          <section className="article-section">
            <div className="section-quote">“[We] sleep backstage and watch the sunrise from the highway. ... All of that is worth it.”</div>
            <div className="section-author">CJ Harvey, USA</div>
            <div className="section-image-main">
              <img src="https://cdn.sanity.io/images/ieogcuy1/production/fbe6f4c18649196f2e8b28115604fe4f984ad27c-2221x1230.jpg" alt="Polaroid frame with couple kissing" />
            </div>
            <div className="section-details">
              Shot on<br />
              Polaroid Go Instant Camera Generation 2<br />
              Polaroid Go Color Film Double Pack
            </div>
            <div className="section-text-block">
              <h3>CJ lives out of her comfort zone (and her suitcase).</h3>
              <p>After ten years documenting touring bands, CJ is living proof that to make the gig—and get the shot—you gotta live out of your comfort zone (and your suitcase).</p>
              <p>We gave her our most take-anywhere-able camera yet—the Polaroid Go Gen 2—to document the many physical experiences the digital world will never replace. Want to document the ups and downs of your adventure?</p>
            </div>
            <div className="section-image-secondary">
              <img src="https://cdn.sanity.io/images/ieogcuy1/production/0e182524a3f66ab61bb72d0f838fe7da203a8fe4-760x796.jpg" alt="Girl with Polaroid Go" />
            </div>
            <a href="#" className="cta-link">Capture real life on the Go.</a>
          </section>

          {/* Vitoria Mendonca Section */}
          <section className="article-section">
            <div className="section-quote">“Skateboarding is a pain in the ass, but we love it.”</div>
            <div className="section-author">Vitória Mendonça, Brazil</div>
            <div className="section-image-main">
              <img src="https://cdn.sanity.io/images/ieogcuy1/production/ce8182f6cf2b55a63ee4d8e0cec6570708b68291-720x795.jpg" alt="Polaroid frame with Vitoria Mendonca" />
            </div>
            <div className="section-details">
              Shot on<br />
              Polaroid Go Instant Camera Generation 2<br />
              Polaroid Go Color Film Double Pack
            </div>
            <div className="section-text-block">
              <h3>Failure isn’t a part of the sport. It is the sport.</h3>
              <p>To borrow Vitória’s words: Skateboarders like to suffer. Failure isn’t just a part of the sport – it is the sport. By carrying our super-portable Go Gen 2 around on a skate day, Vitoria documents how all that pain is worth it for the one moment you nail it. Trick or picture. Want to chase the feeling of achievement?</p>
            </div>
            <div className="section-image-secondary">
              <img src="https://cdn.sanity.io/images/ieogcuy1/production/c65d7246393362e54ab2cea399d92a2ab8572597-760x795.jpg" alt="Lifestyle shoot with Vitoria Mendonca" />
            </div>
            <a href="#" className="cta-link">Capture real life on the Go.</a>
          </section>

          {/* Katie Silvester Section */}
          <section className="article-section">
            <div className="section-quote">“Despite all [the frustrations] people become parents again and again - all over the world.”</div>
            <div className="section-author">Katie Silvester, UK</div>
            <div className="section-image-main">
              <img src="https://cdn.sanity.io/images/ieogcuy1/production/9456552dd1e6d1ee8d3cbfe4e10c56a7363a828e-760x795.jpg" alt="Kids in bath" />
            </div>
            <div className="section-text-block">
              <h3>Kids are as frustrating as they are rewarding.</h3>
              <p>Having kids is equally challenging as it is rewarding. But are the two related? Katie Silvester interviewed her sister, brother-in-law, niece and nephew to find out if all that frustration is worth it in the end – documenting the entire process on the easy-to-use Polaroid Now Gen 2 (when she could wrestle it away from the kids). Want an easy-to-use camera for life’s growing moments?</p>
            </div>
            <a href="#" className="cta-link">Capture real life on the Now.</a>
          </section>

          {/* Ry Shorosky Section */}
          <section className="article-section">
            <div className="section-quote">“Venturing into the unknown can surprise you. And become a cleansing of the soul.”</div>
            <div className="section-author">Ry Shorosky, USA</div>
            <div className="section-image-main">
              <img src="https://cdn.sanity.io/images/ieogcuy1/production/31a562213a2f51125017d634fb7461bad5e4fac0-760x795.jpg" alt="Man riding horse" />
            </div>
            <div className="section-text-block">
              <h3>The open road is a beautifully lonely place.</h3>
              <p>Nothing encapsulates “a slower way of life” than trucking through the American Midwest, Polaroid Now+ on your hip. Through his creative use of the Now+ app-connectivity and filters, Ry Shorosky explores how an exploratory approach to life—and photography—can be both isolating and exhilarating. Want to explore your creativity?</p>
            </div>
            <a href="#" className="cta-link">Capture real life on the Now+.</a>
          </section>

          {/* Product Showcase */}
          <div className="product-showcase">
            <div className="product-card-mini">
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FGo_Blue__Shadows_V1.png%3Fv%3D1770027419&w=384&q=90" alt="Go Gen 2" />
              <h4>Polaroid Go Instant Camera Generation 2</h4>
              <p>The world’s smallest instant camera</p>
            </div>
            <div className="product-card-mini">
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FNow_Blue__Shadows_V2.png%3Fv%3D1761917408&w=384&q=90" alt="Now Gen 2" />
              <h4>Polaroid Now Instant Camera Generation 2</h4>
              <p>The classic instant camera</p>
            </div>
            <div className="product-card-mini">
              <img src="https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F1135%2F7914%2Ffiles%2FNow__Green__Shadows_V1.png%3Fv%3D1724849743&w=384&q=90" alt="Now+ Gen 2" />
              <h4>Polaroid Now+ Instant Camera Generation 2 & Lens Filters</h4>
              <p>The classic instant camera plus app connectivity</p>
            </div>
          </div>
        </article>
      </main>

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
    </div>
  );
};

export default InstantWhatsNew;
