// src/components/Components/ShipmentMap.jsx

import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapMarker } from './MapMarker';
import StatusBadge from './StatusBadge';
import { PhoneIcon } from "@heroicons/react/24/solid";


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

const ShipmentMap = ({ shipment, selectShipment }) => {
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

  // Get status badges from shipment data
  const statusBadges = [
    {
      text: shipment.status?.excursion === "High risk" ? "High Risk" :
            shipment.status?.excursion === "Medium risk" ? "Medium Risk" : "No Risk",
      color: shipment.status?.excursion === "High risk" ? "red" :
             shipment.status?.excursion === "Medium risk" ? "yellow" : "green"
    },
    {
      text: `${shipment.deviceStatus?.batteryLevel || 'N/A'}%`,
      type: "battery"
    },
    {
      text: shipment.status?.onTime ? "On Time" : "Delayed",
      color: shipment.status?.onTime ? "green" : "red"
    }
  ];

  return (
    <div className="flex flex-col w-full h-full">
      {/* Close Button */}
      <div className="flex justify-end mb-2">
        <button
          onClick={() => selectShipment(null)}
          className="text-neutral-600 hover:text-neutral-800 transition-colors"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-6 w-6" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M6 18L18 6M6 6l12 12" 
            />
          </svg>
        </button>
      </div>

      {/* Status Badges and Truck Icon Section */}
      <div className="flex flex-col items-end mb-4">
        {/* Status Badges */}
        <div className="flex gap-1.5 items-center justify-end w-[205px] mb-4">
          {statusBadges.map((badge, index) => (
            <StatusBadge key={index} {...badge} size="medium" />
          ))}
        </div>
        
        {/* Truck Icon and Line */}
        <div className="flex flex-col items-center w-[205px]">
          <div className="flex flex-col items-center w-[140px]">
            <img
              src="/truck.png"
              alt="Truck icon"
              className="object-contain w-8 aspect-[2.87]"
            />
            <div className="mt-1.5 w-[205px] rounded-xl border-[1.5px] border-green-600 border-solid min-h-[2px]" />
          </div>
        </div>
      </div>

      {/* Courier Info Section */}
      <div className="bg-neutral-100 rounded-md p-2 mb-2 w-[205px] ml-auto">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="font-bold text-xs">Courier</div>
            <div className="text-xs">WC</div>
            <div className="text-[10px]">Jessica Tom</div>
            <div className="flex items-center gap-1 text-[10px]">
              <span>+1578-898-9176</span>
              <PhoneIcon className="w-3 h-3 text-neutral-600" />
            </div>
          </div>
          <img
            src="/courier.png"
            alt="Courier"
            className="w-10 h-10 rounded-full ml-2 mr-1"
          />
        </div>
      </div>

      {/* Map Section */}
      <div className="flex-1 rounded-lg overflow-hidden">
        {markers.length > 0 ? (
          <MapContainer
            center={bounds ? bounds.getCenter() : defaultCenter}
            zoom={defaultZoom}
            className="h-full"
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
            zoomControl={false}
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
    </div>
  );
};

export default ShipmentMap;
