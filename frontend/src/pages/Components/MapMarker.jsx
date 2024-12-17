// frontend/src/pages/Components/MapMarker.jsx
import React from 'react';
import L from 'leaflet';
import { Marker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Ensure Leaflet's default icon assets are correctly referenced
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png', // Default shadow
});


// Create custom marker icons for different location types
const markerIcons = {
  origin: new L.Icon({
    iconUrl: '/markers/origin-marker.png',
    iconRetinaUrl: '/markers/origin-marker-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  }),
  current_location: new L.Icon({
    iconUrl: '/markers/current-marker.png',
    iconRetinaUrl: '/markers/current-marker-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  }),
  destination: new L.Icon({
    iconUrl: '/markers/destination-marker.png',
    iconRetinaUrl: '/markers/destination-marker-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  }),
  default: new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  })
};

export const MapMarker = ({ position, type = 'default', children }) => {
  // Add event handlers for hover effects
  const eventHandlers = {
    mouseover: (e) => {
      e.target.openPopup();
    },
    mouseout: (e) => {
      e.target.closePopup();
    }
  };

  return (
    <Marker 
      position={position} 
      icon={markerIcons[type] || markerIcons.default}
      eventHandlers={eventHandlers}
    >
      {children}
    </Marker>
  );
};