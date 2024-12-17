// src/components/Components/ShipmentMap.jsx

import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapMarker } from './MapMarker';

// Fix Leaflet's default icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/marker-icon-2x.png', // Ensure these images are in the public folder
  iconUrl: '/marker-icon.png',
  shadowUrl: '/marker-shadow.png',
});

// Optional: Custom icons for better differentiation
const originIcon = new L.Icon({
  iconUrl: '/markers/origin-marker.png', // Place custom icons in public/icons/
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const destinationIcon = new L.Icon({
  iconUrl: '/markers/destination-marker.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const currentLocationIcon = new L.Icon({
  iconUrl: '/markers/current-marker.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Component to recenter the map based on bounds
const RecenterMap = ({ bounds }) => {
  const map = useMap();
  if (bounds.isValid()) {
    map.fitBounds(bounds, { padding: [50, 50] });
  }
  return null;
};

const ShipmentMap = ({ shipment }) => {
  console.log('🗺️ Map received shipment:', shipment);

  const defaultCenter = [39.8283, -98.5795]; // Center of USA
  const defaultZoom = 4;

  // Determine marker positions
  const markers = [];

  if (shipment?.origin?.coordinates) {
    markers.push({
      position: [shipment.origin.coordinates.latitude, shipment.origin.coordinates.longitude],
      description: 'Origin',
      icon: originIcon,
    });
  } else {
    console.warn('Origin coordinates are undefined for shipment:', shipment.shipmentId);
  }

  if (shipment?.destination?.coordinates) {
    markers.push({
      position: [shipment.destination.coordinates.latitude, shipment.destination.coordinates.longitude],
      description: 'Destination',
      icon: destinationIcon,
    });
  } else {
    console.warn('Destination coordinates are undefined for shipment:', shipment.shipmentId);
  }

  if (shipment?.currentLocation?.coordinates) {
    markers.push({
      position: [shipment.currentLocation.coordinates.latitude, shipment.currentLocation.coordinates.longitude],
      description: 'Current Location',
      icon: currentLocationIcon,
    });
  } else {
    console.warn('Current location coordinates are undefined for shipment:', shipment.shipmentId);
  }

  // Calculate bounds
  let bounds = null;
  if (markers.length > 0) {
    bounds = L.latLngBounds(markers.map(marker => marker.position));
  }

  console.log('📍 Available markers:', markers);
  console.log('📏 Map bounds:', bounds);

  // Create route coordinates arrays
  const completedRoute = [];
  const remainingRoute = [];

  if (shipment?.origin?.coordinates && shipment?.currentLocation?.coordinates) {
    completedRoute.push(
      [shipment.origin.coordinates.latitude, shipment.origin.coordinates.longitude],
      [shipment.currentLocation.coordinates.latitude, shipment.currentLocation.coordinates.longitude]
    );
  }

  if (shipment?.currentLocation?.coordinates && shipment?.destination?.coordinates) {
    remainingRoute.push(
      [shipment.currentLocation.coordinates.latitude, shipment.currentLocation.coordinates.longitude],
      [shipment.destination.coordinates.latitude, shipment.destination.coordinates.longitude]
    );
  }

  // Polyline styles
  const completedRouteStyle = { color: '#9CA3AF', weight: 3, dashArray: '5, 10' }; // Gray dashed line
  const remainingRouteStyle = { color: '#10B981', weight: 3, dashArray: '5, 10' }; // Green dashed line

  return (
    <div className="w-full h-full rounded-lg overflow-hidden" style={{ height: '100%' }}>
      {markers.length > 0 ? (
        <MapContainer
          center={bounds ? bounds.getCenter() : defaultCenter}
          zoom={defaultZoom}
          className="h-full"
          style={{ 
            height: '100%', 
            width: '100%',
            minHeight: '0', 
            maxHeight: '100%'
          }}
          scrollWheelZoom={true}
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Draw completed route (origin to current) */}
          {completedRoute.length > 0 && (
            <Polyline positions={completedRoute} pathOptions={completedRouteStyle} />
          )}

          {/* Draw remaining route (current to destination) */}
          {remainingRoute.length > 0 && (
            <Polyline positions={remainingRoute} pathOptions={remainingRouteStyle} />
          )}

          {/* Markers */}
          {markers.map((marker, index) => (
            <MapMarker
              key={index}
              position={marker.position}
              type={marker.description.toLowerCase().replace(' ', '_')}
            >
              <Popup>{marker.description}</Popup>
            </MapMarker>
          ))}

          {bounds && <RecenterMap bounds={bounds} />}
        </MapContainer>
      ) : (
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500">No location data available for this shipment.</p>
        </div>
      )}
    </div>
  );
};

export default ShipmentMap;
