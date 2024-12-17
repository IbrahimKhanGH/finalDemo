import React, { useRef, useEffect, useState } from "react";
import Globe from "react-globe.gl";
import * as THREE from "three";

const GlobalShipmentMap = ({ shipments, onShipmentSelect, filterType }) => {
  const globeEl = useRef();
  const [dimensions, setDimensions] = useState({ width: 1110, height: 1110 });
  const [countries, setCountries] = useState([]);

  // Fetch country polygons data
  useEffect(() => {
    fetch(
      "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson"
    )
      .then((response) => response.json())
      .then((data) => setCountries(data.features))
      .catch((error) => console.error("Error loading GeoJSON data:", error));
  }, []);

  // Define custom globe material
  const globeMaterial = new THREE.MeshPhongMaterial({
    color: "#F5F5F5", // Gray color for oceans
    shininess: 0, // Matte finish
  });

  // Handle container resizing
  useEffect(() => {
    const updateDimensions = () => {
      const container = document.querySelector(".globe-container");
      if (container) {
        setDimensions({
          width: Math.min(1110, container.offsetWidth),
          height: Math.min(1110, container.offsetHeight),
        });
      }
    };

    window.addEventListener("resize", updateDimensions);
    updateDimensions();
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  useEffect(() => {
    if (globeEl.current) {
      globeEl.current.controls().autoRotate = false;

      // Set initial point of view to show bottom-right of US
      globeEl.current.pointOfView({
        lat: 25, // Latitude for southern US
        lng: -85, // Longitude for eastern US
        altitude: 2.5, // Zoom level (higher = further out)
      });

      globeEl.current.controls().enableZoom = true;
      globeEl.current.controls().minDistance = 200;
      globeEl.current.controls().maxDistance = 800;
    }
  }, []);

  const getPointColor = (shipment) => {
    switch (filterType) {
      case 'highRisk':
        return shipment.status.excursion === "High risk" ? "#EF4444" : "#cccccc";
      case 'mediumRisk':
        return shipment.status.excursion === "Medium risk" ? "#F59E0B" : "#cccccc";
      case 'detected':
        return shipment.status.excursion === "Detected" ? "#8B5CF6" : "#cccccc";
      default:
        // Default colors based on status
        switch (shipment.status.excursion) {
          case "High risk": return "#EF4444";
          case "Medium risk": return "#F59E0B";
          case "Detected": return "#8B5CF6";
          default: return "#6391FF";
        }
    }
  };

  const points = shipments
    .filter((shipment) => {
      if (!shipment?.currentLocation?.coordinates) return false;
      
      // Filter points based on filterType
      switch (filterType) {
        case 'highRisk':
          return shipment.status.excursion === "High risk";
        case 'mediumRisk':
          return shipment.status.excursion === "Medium risk";
        case 'detected':
          return shipment.status.excursion === "Detected";
        default:
          return true;
      }
    })
    .map((shipment) => ({
      lat: shipment.currentLocation.coordinates.latitude,
      lng: shipment.currentLocation.coordinates.longitude,
      size: 0.4,
      color: getPointColor(shipment),
      altitude: 0.06,
      shipment: shipment,
    }));

  const getLocationDisplay = (location) => {
    console.log('Location data:', location);
    console.log('Address type:', typeof location?.address);
    console.log('Full address:', location?.address);

    if (!location?.address) {
      console.log('No address found');
      return 'Unknown';
    }

    // If it's an object with city property
    if (typeof location.address === 'object' && location.address.city) {
      console.log('Found city in object:', location.address.city);
      return location.address.city;
    }

    // If it's a string, try to get the first part
    if (typeof location.address === 'string') {
      const city = location.address.split(',')[0];
      console.log('Extracted city from string:', city);
      return city;
    }

    console.log('No matching format found');
    return 'Unknown';
  };

  return (
    <div
      className="globe-container absolute bottom-0 right-0 bg-transparent"
      style={{
        width: "800px",
        height: "800px",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          right: "-50px",
          bottom: "-150px",
          pointerEvents: "auto",
          width: "900px",
          height: "900px",
        }}
      >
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
          polygonCapColor={() => "rgba(255, 255, 255, 1)"}
          polygonSideColor={() => "rgba(255, 255, 255, 0.7)"}
          polygonStrokeColor={() => "#000000"}
          pointsData={points}
          pointAltitude={0.06}
          pointRadius="size"
          pointColor="color"
          pointLabel={point => {
            console.log('Full shipment data:', point.shipment);
            return `
              <div class="p-2 bg-white rounded shadow-lg border border-gray-200">
                <div class="font-bold text-gray-900 text-sm mb-1">${point.shipment.shipmentId}</div>
                <div class="text-xs text-gray-700">
                  From: ${getLocationDisplay(point.shipment.origin)}<br/>
                  To: ${getLocationDisplay(point.shipment.destination)}
                </div>
              </div>
            `;
          }}
          onPointClick={(point) => onShipmentSelect(point.shipment)}
          waitForGlobeReady={true}
          animateIn={true}
        />
      </div>
    </div>
  );
};

export default GlobalShipmentMap;
