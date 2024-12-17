import React, { useRef, useEffect, useState } from 'react';
import Globe from 'react-globe.gl';
import * as THREE from 'three';

const GlobalShipmentMap = ({ shipments, onShipmentSelect }) => {
  const globeEl = useRef();
  const [dimensions, setDimensions] = useState({ width: 1110, height: 1110 });
  const [countries, setCountries] = useState([]);

  // Fetch country polygons data
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson')
      .then(response => response.json())
      .then(data => setCountries(data.features))
      .catch(error => console.error('Error loading GeoJSON data:', error));
  }, []);

  // Define custom globe material
  const globeMaterial = new THREE.MeshPhongMaterial({
    color: '#F5F5F5', // Gray color for oceans
    shininess: 0 // Matte finish
  });

  // Handle container resizing
  useEffect(() => {
    const updateDimensions = () => {
      const container = document.querySelector('.globe-container');
      if (container) {
        setDimensions({
          width: Math.min(1110, container.offsetWidth),
          height: Math.min(1110, container.offsetHeight)
        });
      }
    };

    window.addEventListener('resize', updateDimensions);
    updateDimensions();
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = false;
      
      // Set initial point of view to show bottom-right of US
      globeEl.current.pointOfView({
        lat: 25,      // Latitude for southern US
        lng: -85,     // Longitude for eastern US
        altitude: 2.5 // Zoom level (higher = further out)
      });

      globeEl.current.controls().enableZoom = true;
      globeEl.current.controls().minDistance = 200;
      globeEl.current.controls().maxDistance = 800;
    }
  }, []);

  const points = shipments
    .filter(shipment => shipment?.currentLocation?.coordinates)
    .map(shipment => ({
      lat: shipment.currentLocation.coordinates.latitude,
      lng: shipment.currentLocation.coordinates.longitude,
      size: 6,
      color: '#6391FF',
      shipment: shipment
    }));

  return (
    <div className="globe-container absolute bottom-0 right-0 bg-transparent"
         style={{
           width: '800px',
           height: '800px',
           pointerEvents: 'none',
           zIndex: 0
         }}>
      <div style={{
        position: 'absolute',
        right: '-50px',
        bottom: '-150px',
        pointerEvents: 'auto',
        width: '900px',
        height: '900px',
      }}>
        <Globe
          ref={globeEl}
          width={1100}
          height={1100}
          globeMaterial={globeMaterial}
          showGlobe={true}
          showAtmosphere={true}
          atmosphereColor="#ffffff"
          atmosphereAltitude={0.15}
          backgroundColor="#ffffff"
          polygonsData={countries}
          polygonCapColor={() => 'rgba(255, 255, 255, 1)'}
          polygonSideColor={() => 'rgba(255, 255, 255, 0.7)'}
          polygonStrokeColor={() => '#000000'}
          pointsData={points}
          pointAltitude={0.06}
          pointRadius="size"
          pointColor="color"
          pointLabel={point => `
            <div class="p-2 bg-white rounded shadow-lg">
              <div class="font-bold">${point.shipment.shipmentId}</div>
              <div class="text-sm">
                From: ${point.shipment.origin?.city || 'Unknown'}<br/>
                To: ${point.shipment.destination?.city || 'Unknown'}
              </div>
            </div>
          `}
          onPointClick={point => onShipmentSelect(point.shipment)}
          waitForGlobeReady={true}
          animateIn={true}
        />
      </div>
    </div>
  );
};

export default GlobalShipmentMap;
