import React from 'react';
import { Search, User, ChevronDown, ArrowRight, Check } from 'lucide-react';
import './InstantDeveloping.css';

const articles = [
  {
    id: 1,
    category: "Creative Inspirations",
    title: "Be even more creative with your Polaroid camera and film.",
    excerpt: "Emulsion Lift | Transparencies | Cross-Stitch | Cut-up Collage | Light Painting | Double Exposure",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F2b6fc43214ba5d8879ef577ebf16bd3aff44912e-1380x920.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 2,
    category: "Journal",
    title: "Ben & Tomato. Polaroid & China.",
    excerpt: "Preservation. Life. Chemistry.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fa8e6142128becdcafebfc4bc099c338b01ad358f-690x480.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 3,
    category: "Creative Inspirations",
    title: "Real life is not black and white.",
    excerpt: "Exploring the nuances of instant photography in the modern world.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F00b670b76866e81e1400db6dd7ea8c7d983e8ca1-1920x1080.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 4,
    category: "R&D",
    title: "Polaroid Now and Now+ Instant Cameras Generation 3",
    excerpt: "Good things come in (Generation) 3s",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F4d77bee993954ceb08a7a7789c88c66439fa6d90-1035x690.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 5,
    category: "Interview",
    title: "Edwin Land, Retinex Theory",
    excerpt: "From Polaroid Pictures to Perception: Enter the world of Edwin Land's Retinex Theory.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fe8e5033d4a154e9c50eabbeb36f368edfe607cda-380x600.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 6,
    category: "Interview",
    title: "In conversation with Alan Schaller",
    excerpt: "The master of black and white photography shares his insights.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fe56c58296f81ec96ca7765d6da808bb5a61b0e6b-870x979.png%3Frect%3D0%2C29%2C870%2C950%26w%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 7,
    category: "Collabs",
    title: "Polaroid x Keith Haring: Made to break rules",
    excerpt: "One of the most iconic artists of all time captured his life and work with a Polaroid camera.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F4c8df5ffcae09899b8e2fc5070b0f038c9dff02e-1740x1900.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 8,
    category: "R&D",
    title: "reclaimed green: experimental chemistry",
    excerpt: "Reclaimed Green: Experi-mental Chemistry",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F3bac6bd95950d3bb5c876a8319bf52e5b8ee2d25-1740x1900.png%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 9,
    category: "Journal",
    title: "Real life is a pain in the ass. That’s why it’s worth it.",
    excerpt: "Digitization has made everything too convenient. But true beauty lies in the physical, slow, and frustrating moments.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fad1091f8a9ea3fab8ac521cbcad96e8907e52297-1108x1108.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 10,
    category: "Creative Inspirations",
    title: "The Go create project: Madrona Redhawk on creating for yourself",
    excerpt: "Bobby pins, plastic forks, or the toe of a cowboy boot. For Madrona Redhawk her next beauty look doesn’t need a blush brush.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fa15dc06bcb73a8c8163a0f80d27c62d1566791e4-760x760.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 11,
    category: "Creative Inspirations",
    title: "The Go create project: Arlo Parks on inspiration",
    excerpt: "We’ve partnered with some of the most exciting contemporary creators to get a close-up on the creative process.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fec57ced177ef0537a2746daba3ecb136e31b98cb-1108x1108.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 12,
    category: "Creative Inspirations",
    title: "The Go create project: Quinn Whitney Wilson on creative blocks",
    excerpt: "For Quinn Whitney Wilson, getting messy is part of the creative process.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F165a3459d9b286e36306748ae23a1603c124ccf7-1742x1902.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 13,
    category: "R&D",
    title: "What’s New (and Blue) in Gen 2: Polaroid Go",
    excerpt: "That’s right, we heard your demands and the world’s smallest instant camera got some shiny new upgrades.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2Fc43aea2e8a62eed8922a5ff07a1083574816fe93-3001x1720.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 14,
    category: "R&D",
    title: "The ‘Imperfectionism’ Guide",
    excerpt: "How to get the most out of the Polaroid I-2 camera – and the process of instant photography.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F034f5b3e5286efddf0b35fa5af28a5dbb38b1953-1108x1108.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  },
  {
    id: 15,
    category: "R&D",
    title: "Reclaimed Blue 600 Film: Under the microscope",
    excerpt: "In the only remaining Polaroid factory in the world, there is a lab. And in that lab, smart & adventurous scientists conduct experiments.",
    img: "https://www.polaroid.com/_next/image?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fieogcuy1%2Fproduction%2F277dd8abb4ebd2c24538d1d26631db3befa1005d-1108x1108.jpg%3Fw%3D500%26fm%3Dwebp%26q%3D90%26dpr%3D2&w=3840&q=90"
  }
];

const InstantDeveloping = () => {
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
    <div className={`developing-page ${!isVisible ? 'nav-hidden' : ''}`}>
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
      <header className="developing-header">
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
      <main className="developing-main">
        <section className="journal-hero">
          <h1 className="journal-title">Journal</h1>
          <div className="article-type-section">
            <span className="section-label">ARTICLE TYPE</span>
            <div className="type-buttons">
              <button className="type-btn">Collabs</button>
              <button className="type-btn">Creative Inspirations</button>
              <button className="type-btn">R&D</button>
              <button className="type-btn">interview</button>
            </div>
          </div>
        </section>

        <section className="developing-grid">
          {articles.map((article) => (
            <div key={article.id} className="grid-item">
              <div className="item-image">
                <img src={article.img} alt={article.title} />
              </div>
              <div className="item-content">
                <span className="item-category">{article.category}</span>
                <h3 className="item-title">{article.title}</h3>
                <p className="item-excerpt">{article.excerpt}</p>
                <a href="#" className="read-more">Read more</a>
              </div>
            </div>
          ))}

          {/* Members Block */}
          <div className="members-block">
            <div className="members-video">
              <video autoPlay loop muted playsInline>
                <source src="https://cdn.sanity.io/files/ieogcuy1/production/07131d46a663aee99a795bdf8844de3f3cb21ece.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="members-container-inner">
              <h2>Polaroid Members</h2>
              <p>Love instant photography? Join Polaroid Membership for 10% off your first order (within 30 days). Get early event access, year-round 30% off accessories, and more. Free and easy to sign up!</p>
              <ul className="benefits-list">
                <li><Check size={16} strokeWidth={3} /> 10% off your first order (within 30 days of signing up)</li>
                <li><Check size={16} strokeWidth={3} /> Early access to special events and offers</li>
                <li><Check size={16} strokeWidth={3} /> 30% off all accessories all year long</li>
              </ul>
              <button className="become-member-btn">BECOME A MEMBER</button>
            </div>
          </div>
        </section>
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

export default InstantDeveloping;
