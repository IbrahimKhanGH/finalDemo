// src/components/Components/ShipmentCard.jsx

import React from "react";
import { PhoneIcon } from "@heroicons/react/24/solid";

// Helper function to get battery color
const getBatteryColor = (percentage) => {
  if (percentage >= 70) return "green";
  if (percentage >= 30) return "yellow";
  return "red";
};

// frontend/src/pages/Components/ShipmentCard.jsx
// Get battery status from device data
const getBatteryStatus = () => {
  const batteryLevel = shipment?.deviceStatus?.batteryLevel;
  return {
    text: batteryLevel != null ? `${batteryLevel}` : "Battery N/A",
    type: "battery",
  };
};

// StatusBadge Component
const StatusBadge = ({ text, type, color }) => {
  // Helper function to get background and border colors
  const getColorClasses = (color) => {
    switch (color) {
      case 'red': 
        return {
          bg: 'bg-red-100',
          border: 'border-red-600',
          text: 'text-red-600'
        };
      case 'yellow':
        return {
          bg: 'bg-yellow-100',
          border: 'border-yellow-600',
          text: 'text-yellow-600'
        };
      case 'green':
        return {
          bg: 'bg-green-100',
          border: 'border-green-600',
          text: 'text-green-600'
        };
      default:
        return {
          bg: 'bg-gray-100',
          border: 'border-gray-600',
          text: 'text-gray-600'
        };
    }
  };

  // Special handling for battery percentage
  if (type === "battery" && text !== "Battery N/A") {
    const percentage = parseFloat(text);
    const batteryColor = getBatteryColor(percentage);
    const formattedText = `${Math.round(percentage)}%`;
    const colorClasses = getColorClasses(batteryColor);

    return (
      <div className="flex flex-col self-stretch my-auto rounded-xl w-[90px]">
        <div
          className={`px-2 py-1 rounded-xl border ${colorClasses.bg} ${colorClasses.border} ${colorClasses.text}
          text-[9px] text-center whitespace-nowrap`}
        >
          {formattedText}
        </div>
      </div>
    );
  }

  // Default badge rendering for non-battery badges
  const colorClasses = getColorClasses(color);
  return (
    <div className="flex flex-col self-stretch my-auto rounded-xl w-[90px]">
      <div
        className={`px-2 py-1 rounded-xl border ${colorClasses.bg} ${colorClasses.border} ${colorClasses.text}
        text-[9px] text-center whitespace-nowrap`}
      >
        {text}
      </div>
    </div>
  );
};

// First, define the state abbreviations mapping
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

// ShipmentDetails Component
const ShipmentDetails = ({
  label,
  location,
  timestamp,
  isOrigin,
  previousPostalCode
}) => {
  const formatLocation = (location) => {
    if (!location?.address) return "Unknown";
    const { state, postalCode } = location.address;
    
    // Handle missing postal code
    let finalPostalCode = postalCode;
    if (!finalPostalCode) {
      if (previousPostalCode) {
        // Use previous postal code if available
        finalPostalCode = previousPostalCode;
      } else if (location.coordinates) {
        // If we have coordinates, use them to create a pseudo postal code
        const { latitude, longitude } = location.coordinates;
        finalPostalCode = `${Math.abs(latitude).toFixed(1)}°${latitude >= 0 ? 'N' : 'S'}`; 
      } else {
        finalPostalCode = '---';
      }
    }
    
    // Convert state name to two-letter abbreviation
    const stateAbbr = state.length > 2 ? stateInitials[state] || state : state;
    return `${finalPostalCode}, ${stateAbbr}`;
  };

  const formatTimestamp = (timestamp) => {
    if (!timestamp) return "N/A";
    try {
      const date = new Date(timestamp);
      if (isNaN(date.getTime())) return "N/A";
      
      const dateStr = date.toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: '2-digit'
      });

      const timeStr = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });

      const offset = -date.getTimezoneOffset() / 60;
      const timeZone = `GMT${offset >= 0 ? '+' : ''}${offset}`;

      return `${dateStr} at ${timeStr} (${timeZone})`;
    } catch (error) {
      console.error("Error formatting timestamp:", error);
      return "N/A";
    }
  };

  return (
    <div className="flex items-start">
      <div className="text-[9px] font-bold text-black min-w-[70px]">
        {label}
      </div>
      <div className="flex flex-col text-neutral-500">
        <div className="text-[8px] flex items-center">
          <span className="mr-3">{formatLocation(location)}</span>
          <span className="text-[7px] flex">
            <span className="w-[34px]">{isOrigin ? "Shipped" : "ETA"}</span>
            <span className="ml-0.5">{formatTimestamp(timestamp)}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

// State Abbreviations Mapping
const stateAbbreviations = {
  Alabama: "AL",
  Alaska: "AK",
  Arizona: "AZ",
  Arkansas: "AR",
  California: "CA",
  Colorado: "CO",
  Connecticut: "CT",
  Delaware: "DE",
  Florida: "FL",
  Georgia: "GA",
  Hawaii: "HI",
  Idaho: "ID",
  Illinois: "IL",
  Indiana: "IN",
  Iowa: "IA",
  Kansas: "KS",
  Kentucky: "KY",
  Louisiana: "LA",
  Maine: "ME",
  Maryland: "MD",
  Massachusetts: "MA",
  Michigan: "MI",
  Minnesota: "MN",
  Mississippi: "MS",
  Missouri: "MO",
  Montana: "MT",
  Nebraska: "NE",
  Nevada: "NV",
  "New Hampshire": "NH",
  "New Jersey": "NJ",
  "New Mexico": "NM",
  "New York": "NY",
  "North Carolina": "NC",
  "North Dakota": "ND",
  Ohio: "OH",
  Oklahoma: "OK",
  Oregon: "OR",
  Pennsylvania: "PA",
  "Rhode Island": "RI",
  "South Carolina": "SC",
  "South Dakota": "SD",
  Tennessee: "TN",
  Texas: "TX",
  Utah: "UT",
  Vermont: "VT",
  Virginia: "VA",
  Washington: "WA",
  "West Virginia": "WV",
  Wisconsin: "WI",
  Wyoming: "WY",
};

// Helper function to get state abbreviation
const getStateAbbreviation = (state) => {
  if (!state) return "";
  if (state.length === 2) return state.toUpperCase();
  return stateAbbreviations[state] || state;
};

const ShipmentCard = ({ shipment, onSelect, isSelected }) => {
  // Helper function to determine shipment status
  const getShipmentStatus = () => {
    if (!shipment) return { text: "Unknown", color: "gray" };

    // Add your status logic based on shipment data
    if (shipment.status?.excursion === "High risk") {
      return { text: "High Risk", color: "red" };
    } else if (shipment.status?.excursion === "Medium risk") {
      return { text: "Medium Risk", color: "yellow" };
    }
    return { text: "No Risk", color: "green" };
  };

  // Get battery status from device data
  const getBatteryStatus = () => {
    const batteryLevel = shipment?.deviceStatus?.batteryLevel;
    return {
      text: batteryLevel != null ? `${batteryLevel}` : "Battery N/A",
      type: "battery",
    };
  };

  // Get delivery status
  const getDeliveryStatus = () => {
    if (shipment.isCompleted) {
      return {
        text: "Delivered",
        color: "green",
      };
    }

    const isOnTime = shipment.status?.onTime;
    return {
      text: isOnTime ? "On Time" : "Delayed",
      color: isOnTime ? "green" : "red",
    };
  };

  // Generate status badges dynamically
  const statusBadges = [
    getShipmentStatus(),
    getBatteryStatus(),
    getDeliveryStatus(),
  ];

  return (
    <div
      onClick={() => onSelect(shipment)}
      className={`w-full flex flex-col px-2 py-1 rounded-xl border border-solid 
        ${
          isSelected
            ? "bg-neutral-100 border-neutral-400 shadow-lg"
            : "bg-neutral-100 border-zinc-300 border-opacity-100"
        } 
        transition-all duration-200 cursor-pointer`}
    >
      <div className="flex justify-between items-center w-full">
        {/* Left Side - Shipment Details */}
        <div className="flex flex-col self-stretch my-auto w-[300px]">
          <div className="flex flex-col max-w-full text-base font-bold text-black">
            <div className="flex items-center gap-1.5">
              <div className="w-[110px]">{shipment.shipmentId}</div>
              <PhoneIcon className="w-[15px] h-[15px] text-black" />
            </div>
          </div>
          <div className="flex flex-col mt-2 w-full space-y-1">
            <ShipmentDetails
              label="Origin"
              location={shipment.origin}
              timestamp={shipment.shippedDateTime}
              isOrigin={true}
              previousPostalCode={shipment.origin?.address?.postalCode}
            />
            <ShipmentDetails
              label="Destination"
              location={shipment.destination}
              timestamp={shipment.etaDateTime}
              isOrigin={false}
              previousPostalCode={shipment.origin?.address?.postalCode}
            />
          </div>
        </div>

        {/* Right Side - Status Badges and Icon */}
        <div className="flex flex-col self-stretch my-auto w-[220px] ml-auto">
          <div className="flex gap-2 items-center justify-center w-[220px] ml-auto mr-8">
            {statusBadges.map((badge, index) => (
              <StatusBadge key={index} {...badge} />
            ))}
          </div>
          <div className="flex flex-col mt-4 items-center ml-auto mr-8">
            <img
              loading="lazy"
              src="/truck.png"
              className="object-contain w-10 aspect-[2.87]"
              alt="Truck icon"
            />
            <div className="mt-1.5 w-[220px] rounded-xl border-[1.5px] border-green-600 border-solid min-h-[2px]" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShipmentCard;
