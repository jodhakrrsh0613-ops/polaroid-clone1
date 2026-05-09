import React from 'react';
import './FeatureSection.css';

const FeatureSection = ({ title, subtitle, image, description, reverse }) => {
  return (
    <section className={`feature-section ${reverse ? 'reverse' : ''}`}>
      <div className="feature-container container">
        <div className="feature-image-wrapper fade-in">
          <img src={image} alt={title} className="feature-image" />
        </div>
        <div className="feature-content fade-in">
          <h3 className="feature-subtitle">{subtitle}</h3>
          <h2 className="feature-title">{title}</h2>
          <p className="feature-description">{description}</p>
          <button className="feature-btn">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
