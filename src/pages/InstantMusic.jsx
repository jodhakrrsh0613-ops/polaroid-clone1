import React from 'react';
import { Search, User, ChevronDown } from 'lucide-react';
import './InstantMusic.css';

const InstantMusic = () => {
  return (
    <div className="music-page">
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
      <header className="music-header">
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
      <main className="music-main">
        <div className="terms-container">
          <h1 className="terms-title">Polaroid Music App Terms of Use</h1>
          
          <div className="terms-content">
            <p>
              Polaroid International B.V., including its affiliated companies, officers, employees, agents and consultants ("Polaroid", "we" or “our”) provides an application for third-party smart devices named the Polaroid Music app (the "App"). These terms of use (the "Terms of Use") are applicable to your use of the App, whether or not used in combination with any Polaroid products including the hardware, software, applications and other related firmware and documentation (together the "Products") and the services provided through or in connection with the App (the “Services”) now and in the future. By purchasing, downloading and/or using the App, Products and/or Services, you acknowledge and confirm that you are over the age of 18 and have read, understood, and agree to be bound by the Terms of Use.
            </p>

            <h2>1. The Services & the Products</h2>
            <p>
              1.1. Use of the Services requires Internet access, a compatible third-party device and the App. To use the App in combination with a Polaroid P2, P3 or P4 (each a “Music Player”), you need to grant permission for the App to use Bluetooth® connection and your location. Use of the Products and/or Services may also require periodic updates and may be affected by the performance of these factors. The latest version of Polaroid software may be required for certain features. You agree that meeting these requirements is your responsibility.
            </p>
            <p>
              1.2. You agree to use the Products and the Services only for purposes permitted by these Terms of Use, and only to the extent permitted by any applicable law, regulation, or generally accepted practice in the applicable jurisdiction. You agree that you will not reproduce, copy, duplicate, sell, resell, rent or trade any of the Products or the Services (or any part thereof) for any purpose.
            </p>
            <p>
              1.3. Polaroid is not responsible or liable for the Services or content that you may access through the Products or Services (such as the accuracy, completeness, or operation of the content) and has no obligation to monitor any use of the Products or Services.
            </p>
            <p>
              1.4. Polaroid provides the Products and Services on an “as is, as available” basis and does not guarantee that the Products and Services will always be available, uninterrupted, timely, secure or error-free, nor that the use of the App will be secure. You accept that the Products and Services may be suspended, changed, interrupted, restricted, removed or terminated at any time in whole or in part.
            </p>
            <p>
              1.5. Hardware and/or technological elements of third parties may be required to use some of the Products or Services, including in any event a compatible device with access to the App. It is your own responsibility to make sure that all required elements are available and compatible and have been configured correctly.
            </p>
            <p>
              1.6. Any content streamed, or otherwise accessed through the Products or Services is done at the own discretion and risk of the User. You are solely responsible for any damage to your equipment or loss or corruption of data that results from the download, streaming or access of any such content.
            </p>
            <p>
              1.7. You understand that by using the Services, you may encounter content that may be deemed offensive, indecent, objectionable or illegal, and such content may or may not be initially identified as being explicit. We shall have no liability to you for content that may be found to be offensive, indecent, or objectionable.
            </p>
            <p>
              1.8. The Services, are provided free of charge. As consideration for the use of the Services, you acknowledge and agree that Polaroid may generate revenues (including from advertising and sponsorships), increase goodwill or otherwise increase the value of Polaroid from your use of the Services, and you will have no right to share in any such revenue, goodwill or value. The use, content or functionality of the Services may in the future require payment and/or a subscription, in which case you will be notified.
            </p>
            <p>
              1.9. The Services, or any part thereof, may not be available in all countries or regions and/or languages and we make no representation that the Services, or any feature or part thereof, are appropriate or available for use in any particular location.
            </p>
            <p>
              1.10. Polaroid and its partners may provide certain features that rely upon third-party device-based location information using GPS (or similar technology, where available). When using Third-Party Services that use or provide location data as part of the Services, you are subject to and should review such third party’s terms and privacy policy.
            </p>
            <p>
              1.11. Your dealings with, or participation in, promotions of any third-party advertisers on the App and/or the Services, are solely between you and such third party, and your participation is subject to any terms and conditions associated with that advertisement or promotion. We do not endorse or represent such third parties, and by using the App and/or the Services, you agree that we are not responsible or liable for any loss or damage of any sort incurred as a result of any such dealings or the presence of such third parties on the App and the Services.
            </p>
            <p>
              1.12. You agree to comply with all export and import laws that may be applicable to the use of the Services. You further agree that you will not use the Services for any purposes prohibited by applicable law.
            </p>

            <h2>2. Third-party Services</h2>
            <p>
              2.1. Through the Products and/or the Services, Polaroid may from time-to-time support or provide access to content, technologies, websites, data, networks, servers, software, applications, materials, products, programs, systems, features and/or services of third parties, including without limitation Internet Radio and the music services that link to the App by API integration (the “Third-party Services”). Polaroid reserves the right to impose limits on the use of or access to Third-party Services and/ordiscontinue access to and/or support for any Third-party Services at any time, for any reason, without notice and without liability.
            </p>
            <p>
              2.2. Polaroid does not own or have any control over the Third-party Services and is not and cannot be held responsible for their content, functionality and the use thereof. By enabling API integration and/or otherwise providing access to Third-party Services, Polaroid does not provide any explicit or implicit warranties, representations, or permission regarding the legality, accuracy, completeness, quality, timeliness, validity, copyright compliance, accessibility, availability, functionality or any other aspect such Third-party Services. You hereby waive any claims against Polaroid regarding the content or functioning of Third-party Services.
            </p>
            <p>
              2.3. Use of Third-party Services may require internet access and may require you to accept additional terms and conditions, including without limitation terms of use and/or a privacy policy, and may be subject to additional fees. You are fully responsible and liable for carefully reading any terms of use, privacy policies and other terms and conditions that apply to you and the use by you of Third-party Services.
            </p>
            <p>
              2.4. You acknowledge that by using any of the Third-party Services through the Products and/or the Services, you may encounter content that may be deemed offensive, indecent, objectionable or illegal, which content may or may not be identified as having explicit language, and that the results of any search may automatically and unintentionally generate references to objectionable material and that the use of Third-party Services is at your sole risk and responsibility.
            </p>
            <p>
              2.5. Third-party Services that may be accessed, linked to or displayed on or otherwise accessed via the Services and/or the Products may not be available in all languages or in all countries or regions.
            </p>
            <p>
              2.6. The fact that a particular Third-party Service is displayed or mentioned on any Product packaging or marketing material does not constitute a representation that such Third-party Service will be accessible, available, function in any particular manner or function at all for any length of time.
            </p>

            <h2>3. Internet Radio</h2>
            <p>
              3.1. As part of the Services, the App provides access to a third-party platform enabling Users to search for and play online third-party radio stations, which come directly from our partners (“Internet Radio”). Internet Radio is a service that depends on Third-Party Services, including the availability of the radio content on the relevant platform and can therefore change. Polaroid exercises no control over what content is played on third-party radio stations nor can we guarantee the availability of specific third-party radio stations in Internet Radio.
            </p>
            <p>
              3.2. Polaroid is not responsible for examining or evaluating the content or accuracy of the content available through Internet Radio or of any included or linked third party materials nor do we not endorse any of the third-party materials. Polaroid does assume any responsibility for and will not have any liability for any third-party materials. Links are provided solely as a convenience to you. You agree that you will not use any third-party materials in a manner that would infringe or violate the rights of any other party, and Polaroid is not in any way responsible for any such use by you.
            </p>

            <h2>4. Software & Intellectual property rights</h2>
            <p>
              4.1. You acknowledge and agree that Polaroid and/or its licensors own all legal right, title and interest in and to the Products and the Services, including without limitation documentation, graphics, user interfaces, content, fonts, scripts and any date that came with the Products and Services, software used to implement the Services, software as embedded in the Products for the purpose of operating the Products and any other software provided to you as a part of and/or in connection with the Products and the Services (the “Software”), including any and all copyrights, trademarks and other local and international intellectual property rights that exist therein, whether registered or not. Terms of Use do not grant the User any right, title, or interest in the Products and/or the Services, including without limitation the content of the App, others’ content, Polaroid’s trademarks, logos and other brand features and intellectual property rights.
            </p>
            {/* ... other paragraphs would go here similarly ... */}
            <p>
              4.9. You agree to indemnify and hold Polaroid and its licensors harmless from and against any and all claims, suits, losses, damages, liabilities, costs and expenses incurred by Polaroid and/or its licensors arising out of or related to your failure to comply with the terms of this section 4.
            </p>

            <h2>5. Rules of conduct and limitations</h2>
            <ul>
              <li>you will adhere to the applicable terms and conditions of Third-party Services, as further set out in section 2 above.</li>
              <li>any use by you of the App, other Products and/or Services other than for private, non-commercial use is strictly prohibited.</li>
              <li>you agree not to intentionally interfere with or damage, impair or disable the operation of the Products or Services.</li>
              <li>you agree not to remove, circumvent, disable, damage or otherwise interfere with security features.</li>
              <li>you agree not to obtain materials through unauthorized means.</li>
              <li>you agree not to modify the App.</li>
              <li>you will comply with all applicable laws.</li>
              <li>you will not infringe any third-party rights.</li>
              <li>you will comply with all reasonable instructions from Polaroid.</li>
            </ul>

            <h2>6. Limitation of liability / indemnification</h2>
            <p>
              6.1. Polaroid shall not be liable for damages of any kind, whether direct or indirect, arising out, or related to the use of the Products, the Services, the Software and/or the Third-party Services.
            </p>
            {/* ... etc ... */}

            <h2>9. Contact information</h2>
            <p>
              Polaroid International B.V.<br />
              Danzigerkade 16C<br />
              1013 AP, Amsterdam<br />
              The Netherlands<br />
              Email address: service@polaroid.com / legal@polaroid.com<br />
              Registration number Chamber of Commerce: 59065982
            </p>
          </div>
        </div>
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
              <div className="spacer-mobile" style={{ height: '40px' }} />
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
              <div className="spacer-mobile" style={{ height: '40px' }} />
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
              <div className="spacer-mobile" style={{ height: '40px' }} />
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
          </div>
          <div className="legal-right">
            <span>Terms of Use | Privacy Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default InstantMusic;
