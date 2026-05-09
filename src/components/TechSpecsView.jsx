import React, { useState } from 'react';
import { RotateCcw, Grid } from 'lucide-react';
import './TechSpecsView.css';

// Images
import cameraFrontImg from '../assets/tech-specs-camera.png';
import cameraBackImg from '../assets/tech-specs-back.png';
import cameraViewfinderImg from '../assets/tech-specs-viewfinder.png';
import cameraLensImg from '../assets/tech-specs-lens.png';
import cameraManualImg from '../assets/tech-specs-manual.png';
import cameraLidarImg from '../assets/tech-specs-lidar.png';

const specDetails = {
  lidar: {
    title: 'LiDAR ranging system.',
    description: 'High-precision continuous autofocus system. Enables sharp focus from as close as 0.4m to infinity, even in low light.',
    image: cameraLidarImg 
  },
  viewfinder: {
    title: 'Viewfinder & integrated display.',
    description: 'Large optical viewfinder includes an integrated display that shows real-time settings including aperture, shutter speed, and battery level.',
    image: cameraViewfinderImg
  },
  lens: {
    title: 'Our sharpest-ever lens.',
    description: '3-element lens with continuous autofocus system; capable of f8 across 0.4m ~ ∞. The sharpest images ever seen in a Polaroid analog instant camera.',
    image: cameraLensImg 
  },
  manual: {
    title: 'Built-in manual controls.',
    description: 'Full creative control with Shutter Priority, Aperture Priority, Manual, Multi-Exposure, and Self Timer modes.',
    image: cameraManualImg 
  }
};

const TechSpecsView = () => {
  const [zoomState, setZoomState] = useState('default'); // 'default', 'lidar', 'viewfinder', 'lens', 'manual'
  const [isBackside, setIsBackside] = useState(false);

  const handleHotspotClick = (area) => {
    if (zoomState === area) {
      setZoomState('default');
    } else {
      setZoomState(area);
    }
  };

  const handleFlip = () => {
    setIsBackside(!isBackside);
    setZoomState('default');
  };

  // Determine active data
  const activeSpec = zoomState !== 'default' ? specDetails[zoomState] : null;

  return (
    <div className="tech-specs-container">
      <div className="tech-specs-scene">
        
        {/* 3D Wrapper */}
        <div className={`camera-wrapper ${isBackside ? 'is-flipped' : ''}`}>
          
          {/* FRONT FACE */}
          <div className="camera-face front">
            <div className={`camera-image-container ${zoomState !== 'default' ? 'is-overlay-active' : ''}`}>
              
              {/* Base Front Image */}
              <img 
                src={cameraFrontImg} 
                alt="Polaroid Camera Front" 
                className={`base-image ${zoomState !== 'default' ? 'fade-out' : 'fade-in'}`}
              />
              
              {/* Dynamic Overlay Image */}
              <img 
                src={activeSpec ? activeSpec.image : cameraFrontImg} 
                alt="Zoomed Detail" 
                className={`overlay-image ${zoomState !== 'default' ? 'fade-in' : 'fade-out'} overlay-${zoomState}`}
              />
              
              {/* Hotspots */}
              <div 
                className={`hotspot hotspot-lidar ${zoomState === 'lidar' ? 'active' : ''}`}
                onClick={() => handleHotspotClick('lidar')}
              >
                {zoomState === 'lidar' ? '-' : '+'}
                <div className="hotspot-label">LiDAR sensor</div>
              </div>

              <div 
                className={`hotspot hotspot-viewfinder ${zoomState === 'viewfinder' ? 'active' : ''}`}
                onClick={() => handleHotspotClick('viewfinder')}
              >
                {zoomState === 'viewfinder' ? '-' : '+'}
                <div className="hotspot-label">Front of viewfinder</div>
              </div>

              <div 
                className={`hotspot hotspot-lens ${zoomState === 'lens' ? 'active' : ''}`}
                onClick={() => handleHotspotClick('lens')}
              >
                {zoomState === 'lens' ? '-' : '+'}
                <div className="hotspot-label">Our sharpest-ever lens</div>
              </div>

              <div 
                className={`hotspot hotspot-manual ${zoomState === 'manual' ? 'active' : ''}`}
                onClick={() => handleHotspotClick('manual')}
              >
                {zoomState === 'manual' ? '-' : '+'}
                <div className="hotspot-label">Built-in manual controls</div>
              </div>

            </div>
          </div>

          {/* BACK FACE */}
          <div className="camera-face back">
            <div className="camera-image-container">
              <img src={cameraBackImg} alt="Polaroid Camera Back" />
            </div>
          </div>

        </div>

        {/* Sliding Text Panel */}
        <div className={`spec-text-panel ${zoomState !== 'default' && !isBackside ? 'is-active' : ''}`}>
          {activeSpec && (
            <>
              <h3 className="spec-title">{activeSpec.title}</h3>
              <p className="spec-description">{activeSpec.description}</p>
            </>
          )}
        </div>

      </div>

      {/* Bottom Controls */}
      <div className="tech-specs-controls">
        <button className="control-btn" onClick={handleFlip}>
          <div className="control-icon">
            <RotateCcw size={18} />
          </div>
          {isBackside ? 'View frontside' : 'View backside'}
        </button>
        <button className="control-btn">
          <div className="control-icon">
            <Grid size={18} />
          </div>
          All specs
        </button>
      </div>

    </div>
  );
};

export default TechSpecsView;
