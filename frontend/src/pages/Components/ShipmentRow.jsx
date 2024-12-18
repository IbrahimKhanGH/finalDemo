// src/components/ShipmentRow.js
import React from 'react';

// Helper function to get state abbreviation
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
  'Wyoming': 'WY'
};

// Helper function to format the address: City, State Abbreviation
const formatAddress = (address) => {
  console.log('📍 Formatting address:', address);
  
  if (!address) {
    console.log('❌ Address is null or undefined');
    return 'N/A';
  }

  const city = address.locality;
  const state = address.state;
  console.log('🏙️ City:', city);
  console.log('🏳️ State:', state);

  if (!city || !state) {
    console.log('❌ Missing locality or state:', { city, state });
    return 'N/A';
  }

  const stateAbbrev = stateInitials[state] || state;
  console.log('🏳️ State Abbreviation:', stateAbbrev);
  
  return `${city}, ${stateAbbrev}`;
};

// Helper function to format datetime
const formatDatetime = (datetime) => {
  if (!datetime) return 'N/A';
  const date = new Date(datetime);
  if (isNaN(date.getTime())) return 'N/A';
  const dateStr = date.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: '2-digit'
  });
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  return `${dateStr} at ${timeStr}`;
};

const ShipmentRow = ({ shipment }) => {
  console.log('📦 Full shipment data:', shipment);
  console.log('🏠 Origin:', shipment.origin);
  console.log('🎯 Destination:', shipment.destination);

  const {
    shipmentId = '#123758',
    type = 'Vaccines',
    details = {
      description: 'High value vaccine',
      dimensions: '8 L x 4 W x 10 H In',
      weight: '25 lbs',
      value: '$125,231'
    },
    device = {
      name: 'Tive',
      id: 'N5635'
    },
    mode = 'Required',
    carrier = 'Express Co',
    trackingNumber = '126748',
    origin,
    destination,
    shippedDateTime,
    etaDateTime,
    status = { excursion: 'none', onTime: true }
  } = shipment;

  // Log the destructured values
  console.log('🏠 Destructured origin:', origin);
  console.log('🎯 Destructured destination:', destination);
  console.log('📅 Shipped DateTime:', shippedDateTime);

  return (
    <tr className="border-b border-gray-300">
      <td style={{ width: '20px' }}></td>
      <td className="px-4 py-2 text-sm text-gray-700 w-24 truncate">{shipmentId}</td>
      <td className="px-4 py-2 text-sm text-gray-700 w-32 truncate">{type}</td>
      <td className="px-4 py-2 text-sm text-gray-700 w-48">
        <span className="block truncate">{details.description}</span>
        <span className="block text-xs truncate">{details.dimensions}</span>
        <span className="block text-xs truncate">{details.weight}</span>
        <span className="block text-xs truncate">{details.value}</span>
      </td>
      <td className="px-4 py-2 text-sm text-gray-700 w-24">
        <span className="block truncate">{device.name}</span>
        <span className="block text-xs truncate">{device.id}</span>
      </td>
      <td className="px-4 py-2 text-sm text-gray-700 w-20 truncate">{mode}</td>
      <td className="px-4 py-2 text-sm text-gray-700 w-24 truncate">{carrier}</td>
      <td className="px-4 py-2 text-sm text-gray-700 w-32 truncate">{trackingNumber}</td>
      
      {/* Origin (Shipped Time) */}
      <td className="px-4 py-2 text-sm text-gray-700 w-36">
        <span className="block truncate">{formatAddress(origin?.address)}</span>
        <span className="block text-xs truncate">{formatDatetime(shippedDateTime)}</span>
      </td>
      
      {/* Destination (ETA Time) */}
      <td className="px-4 py-2 text-sm text-gray-700 w-36">
        <span className="block truncate">{formatAddress(destination?.address)}</span>
        <span className="block text-xs truncate">{formatDatetime(etaDateTime)}</span>
      </td>
      
      {/* Status */}
      <td className="px-4 py-2 text-sm text-center w-20">
        {status.excursion === 'none' ? (
          <img
            src="/check.png"
            alt="All Good"
            className="w-5 h-5 mx-auto"
          />
        ) : (
          <div className="px-2 py-1 rounded text-xs bg-red-500 text-white">
            Fill Gaps
          </div>
        )}
      </td>
    </tr>
  );
};

export default ShipmentRow;
