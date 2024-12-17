// src/components/Components/ShipmentOverview.jsx

import React, { useState } from 'react';
import SensorVisualModal from './SensorVisualModal';
import { tiveApi } from '../../api/tiveApi';

// DetailRow Component
const DetailRow = ({ label, value, multiline = false, valueClassName = '' }) => (
  <div className="flex items-start">
    <div className="text-sm font-bold text-black min-w-[120px]">
      {label}
    </div>
    <div className={`text-xs text-neutral-600 ${multiline ? 'flex flex-col' : ''} ${valueClassName}`}>
      {multiline ? value.split('\n').map((line, i) => (
        <span key={i} className={i === 1 ? 'text-[10px] text-neutral-500' : ''}>{line}</span>
      )) : value}
    </div>
  </div>
);

// Helper function to format address
const formatAddress = (address) => {
  return `${address.street}, ${address.locality}, ${address.state}, ${address.country} ${address.postalCode}`;
};

  
const ShipmentOverview = ({ shipment }) => {
  const [showVisualData, setShowVisualData] = useState(false);

  console.log('📦 Raw shipment data:', {
    origin: shipment.origin,
    destination: shipment.destination,
    fullShipment: shipment
  });
  
  const formatAddress = (address, datetime) => {
    if (!address) return 'Address not available';
    const { street, locality, state, postalCode } = address;
    
    // Format the date if provided
    let dateString = '';
    if (datetime) {
      const date = new Date(datetime);
      const timeZone = 'CST-6'; // Hardcoded for now
      dateString = `\n${date.toLocaleDateString('en-US', { 
        month: '2-digit', 
        day: '2-digit', 
        year: '2-digit'
      })} at ${date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: false 
      })} (${timeZone})`;
    }

    // Extract just the first part of the street address (before the first comma)
    const cleanStreet = street.split(',')[0];
    
    // Convert state to initials (e.g., "California" to "CA")
    const stateInitials = {
      'California': 'CA',
      'Colorado': 'CO',
      // Add more states as needed
    }[state] || state;
    
    return `${cleanStreet}, ${locality}, ${stateInitials} ${postalCode}${dateString}`;
  };

  // Helper function to get battery color
  const getBatteryColor = (percentage) => {
    if (percentage >= 70) return "green";
    if (percentage >= 30) return "yellow";
    return "red";
  };

  // Hardcoded values for now
  const orderNumber = "ORD123456";
  const sku = "SKU987654";
  const weight = "2.5 kg";
  const dimensions = "30 x 20 x 15 cm";
  const value = "$1,500.00";
  const roadId = "RD-789"; // Hardcoded Road ID
  
  const handleRefresh = async () => {
    try {
      const deviceStatus = await tiveApi.getDeviceStatus(shipment.deviceIds[0]);
      shipment.deviceStatus = {
        deviceId: shipment.deviceIds[0],
        batteryLevel: deviceStatus.batteryPowerPercent,
        humidity: deviceStatus.humidity,
        temperature: deviceStatus.temperature,
        lastUpdatedAt: deviceStatus.lastUpdatedAt,
        estimatedBatteryLife: deviceStatus.estimatedBatteryLifeMinutes
      };
      setShowVisualData(false);
      setShowVisualData(true);
    } catch (error) {
      console.error('Failed to refresh sensor data:', error);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="text-lg font-bold text-[#6391FF] mb-4">
        Overview
      </div>

      <div className="rounded-lg flex-1 overflow-y-auto">
        <div className="flex flex-col">
          {/* Group 1: ID, ORD, SKU */}
          <div className="mb-2">
            <DetailRow 
              label="ID" 
              value={shipment.shipmentId || 'N/A'} 
              valueClassName="text-base font-extrabold text-black"
            />
            <DetailRow label="Order" value={orderNumber} />
            <DetailRow label="SKU" value={sku} />
          </div>

          {/* Group 2: Weight, Dimensions, Value */}
          <div className="mb-3">
            <DetailRow label="Weight" value={weight} />
            <DetailRow label="Dimensions" value={dimensions} />
            <DetailRow label="Value" value={value} />
          </div>

          {/* Group 3: Origin & Destination */}
          <div className="space-y-2 mb-4">
            <DetailRow 
              label="Origin" 
              value={shipment.origin ? formatAddress(shipment.origin.address, shipment.shippedDateTime) : 'N/A'}
              multiline={true}
            />
            <DetailRow 
              label="Destination" 
              value={shipment.destination ? formatAddress(shipment.destination.address, shipment.etaDateTime) : 'N/A'}
              multiline={true}
            />
          </div>

          <div className="mb-1">
            <DetailRow 
              label="Sensor" 
              value={`Temp ${shipment.deviceStatus?.temperature || 'N/A'}°C    Road ID ${roadId}`}
            />
            <div className={`text-xs font-bold text-${getBatteryColor(shipment.deviceStatus?.batteryLevel)}-600 pl-[120px]`}>
              {`Battery ${shipment.deviceStatus?.batteryLevel || 'N/A'}%`}
            </div>
            <div 
              className="pl-[120px] mt-2 flex items-center gap-2 cursor-pointer hover:opacity-80"
              onClick={() => setShowVisualData(!showVisualData)}
            >
              <span className="text-xs text-neutral-600 italic mt-[2px]">Detailed report</span>
              <img
                src="/analytics.png"
                alt="Analytics"
                className="w-4 h-4 object-contain"
              />
            </div>
          </div>  
        </div>
      </div>

      <SensorVisualModal 
        isOpen={showVisualData} 
        onClose={() => setShowVisualData(false)}
        sensorData={shipment.deviceStatus}
        onRefresh={handleRefresh}
      />
    </div>
  );
};

export default ShipmentOverview;
