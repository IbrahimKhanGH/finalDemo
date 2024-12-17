// src/components/Components/ShipmentOverview.jsx

import React, { useState } from 'react';
import SensorVisualModal from './SensorVisualModal';
import { tiveApi } from '../../api/tiveApi';
import ShareModal from './ShareModal';

// DetailRow Component
const DetailRow = ({ label, value, multiline = false, valueClassName = '' }) => (
  <div className={`flex ${multiline ? 'items-start' : 'items-center'}`}>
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
  const [showShareModal, setShowShareModal] = useState(false);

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
    
    // Convert state to initials
    const stateInitials = {
      'Alabama': 'AL',
      'Alaska': 'AK',
      'Arizona': 'AZ',
      'Arkansas': 'AR',
      'California': 'CA',
      'Colorado': 'CO',
      'Connecticut': 'CT',
      'Delaware': 'DE',
      'Florida': 'FL',
      'Georgia': 'GA',
      'Hawaii': 'HI',
      'Idaho': 'ID',
      'Illinois': 'IL',
      'Indiana': 'IN',
      'Iowa': 'IA',
      'Kansas': 'KS',
      'Kentucky': 'KY',
      'Louisiana': 'LA',
      'Maine': 'ME',
      'Maryland': 'MD',
      'Massachusetts': 'MA',
      'Michigan': 'MI',
      'Minnesota': 'MN',
      'Mississippi': 'MS',
      'Missouri': 'MO',
      'Montana': 'MT',
      'Nebraska': 'NE',
      'Nevada': 'NV',
      'New Hampshire': 'NH',
      'New Jersey': 'NJ',
      'New Mexico': 'NM',
      'New York': 'NY',
      'North Carolina': 'NC',
      'North Dakota': 'ND',
      'Ohio': 'OH',
      'Oklahoma': 'OK',
      'Oregon': 'OR',
      'Pennsylvania': 'PA',
      'Rhode Island': 'RI',
      'South Carolina': 'SC',
      'South Dakota': 'SD',
      'Tennessee': 'TN',
      'Texas': 'TX',
      'Utah': 'UT',
      'Vermont': 'VT',
      'Virginia': 'VA',
      'Washington': 'WA',
      'West Virginia': 'WV',
      'Wisconsin': 'WI',
      'Wyoming': 'WY',
      'District of Columbia': 'DC',
      'American Samoa': 'AS',
      'Guam': 'GU',
      'Northern Mariana Islands': 'MP',
      'Puerto Rico': 'PR',
      'U.S. Virgin Islands': 'VI'
    }[state] || state;
    
    return `${cleanStreet}, ${locality}, ${stateInitials} ${postalCode}${dateString}`;
  };

  // Helper function to get battery color
  const getBatteryColor = (percentage) => {
    if (percentage >= 70) return "green";
    if (percentage >= 30) return "yellow";
    return "red";
  };

  // Updated values for pharmaceutical logistics
  const orderNumber = "PH24789"; // Format: PH (Pharma) + YY + Sequential number
  const sku = "VAC-MRNA-2024"; // Format: Type + Category + Year
  const weight = "156.8 kg"; // Typical pallet of vaccine shipments
  const dimensions = "120 x 80 x 160 cm"; // Standard Euro pallet dimensions with height
  const value = "$2,450,000.00"; // Typical value for a pallet of vaccines
  const roadId = "CRYO-441"; // Format: CRYO (Cold chain) + Sequential number
  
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
            <div className="flex items-center gap-4">
              <DetailRow 
                label="ID" 
                value={shipment.shipmentId || 'N/A'} 
                valueClassName="text-base font-extrabold text-black"
              />
              <button
                onClick={() => setShowShareModal(true)}
                className="flex items-center gap-1.5 w-[65px] h-[19px] px-2 rounded bg-neutral-100 hover:bg-neutral-200 transition-colors justify-center self-center mt-[2px]"
              >
                <span className="text-xs text-neutral-600 w-[54px] text-center">Share</span>
                <img 
                  src="/mail.png" 
                  alt="Share" 
                  className="w-[11px] h-[7px] object-contain" 
                />
              </button>
            </div>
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
              <span className="text-xs text-gray-600 font-bold italic mt-[2px]">Detailed report</span>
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

      <ShareModal 
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        shipmentId={shipment.shipmentId}
      />
    </div>
  );
};

export default ShipmentOverview;
