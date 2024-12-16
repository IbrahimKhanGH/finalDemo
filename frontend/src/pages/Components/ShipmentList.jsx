// src/components/Components/ShipmentList.jsx

import React from 'react';
import ShipmentCard from './ShipmentCard';

const ShipmentList = ({ shipments, selectedShipment, onShipmentSelect }) => {
  return (
    <div className="w-full">
      {/* Shipment Cards Container */}
      <div className="w-full space-y-3">
        {shipments.map((shipment) => (
          <ShipmentCard
            key={shipment.shipmentId}
            shipment={shipment}
            onSelect={onShipmentSelect}
            isSelected={selectedShipment?.shipmentId === shipment.shipmentId}
          />
        ))}
      </div>
    </div>
  );
};

export default ShipmentList;
