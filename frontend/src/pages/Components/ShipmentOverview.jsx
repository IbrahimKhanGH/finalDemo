// src/components/Components/ShipmentOverview.jsx

import React from 'react';



// DetailRow Component
const DetailRow = ({ label, value, multiline = false, flash = null }) => (
  <div className="flex items-start">
    <div className="text-sm font-bold text-black min-w-[120px]">
      {label}
    </div>
    <div 
      className={`
        text-xs text-neutral-600 
        ${multiline ? 'flex flex-col' : ''} 
        ${flash === 'increase' ? 'animate-flash-green' : ''}
        ${flash === 'decrease' ? 'animate-flash-red' : ''}
      `}
    >
      {value}
    </div>
  </div>
);

// Helper function to format address
const formatAddress = (address) => {
  return `${address.street}, ${address.locality}, ${address.state}, ${address.country} ${address.postalCode}`;
};

  
const ShipmentOverview = ({ shipment }) => {
  console.log('📦 Full shipment data:', shipment);
  
  const formatAddress = (address) => {
    if (!address) {
      return 'Address not available';
    }

    const { street, locality, state, country, postalCode } = address;
    return `${street}, ${locality}, ${state}, ${country} ${postalCode}`;
  };
  
  // Extract current location address
  const currentLocationAddress = shipment?.currentLocation?.address ? shipment.currentLocation.address : null;
  
  // Format shipped date and ETA date
  const shippedDateTime = shipment?.shippedDateTime ? new Date(shipment.shippedDateTime).toLocaleString() : 'N/A';
  const etaDateTime = shipment?.etaDateTime ? new Date(shipment.etaDateTime).toLocaleString() : 'N/A';
  
  return (
    <div className="flex flex-col h-full">
      <div className="text-lg font-bold text-[#6391FF] mb-4">
        Overview
      </div>

      <div className="border border-neutral-200 rounded-lg p-4 flex-1 overflow-y-auto">
        <div className="flex flex-col space-y-2">
          {/* Shipment ID */}
          <DetailRow 
            label="Shipment ID" 
            value={shipment.shipmentId || 'N/A'} 
          />

          {/* Shipped Date/Time */}
          <DetailRow 
            label="Shipped Date/Time" 
            value={shippedDateTime} 
          />

          {/* ETA Date/Time */}
          <DetailRow 
            label="ETA Date/Time" 
            value={etaDateTime} 
          />

          {/* Origin Address */}
          <DetailRow 
            label="Origin" 
            value={shipment.origin ? formatAddress(shipment.origin.address) : 'N/A'}
          />

          {/* Current Location Address */}
          {currentLocationAddress && (
            <DetailRow 
              label="Current Location" 
              value={formatAddress(currentLocationAddress)} 
            />
          )}

          {/* Destination Address */}
          <DetailRow 
            label="Destination" 
            value={shipment.destination ? formatAddress(shipment.destination.address) : 'N/A'}
          />
        </div>
      </div>
    </div>
  );
};

export default ShipmentOverview;
