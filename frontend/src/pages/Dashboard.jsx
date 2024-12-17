// src/components/Dashboard.jsx

import React, { useEffect, useState } from "react";
import { useShipmentsContext } from "../contexts/ShipmentsContext";
import ShipmentList from "./Components/ShipmentList";
import ShipmentOverview from "./Components/ShipmentOverview";
import ShipmentMap from "./Components/ShipmentMap";
import Recommendations from "./Components/Recommendations";
import ChainOfCustody from "./Components/ChainofCustody";
import SideNavigation from "./Components/SideNavigation";

// Default statistics
const defaultStats = {
  totalValue: 0,
  uniqueStates: 0,
  avgTransitTime: 0,
  onTimeDelivery: {
    current: 0,
    growth: 0,
  },
};

// Helper function to determine shipment status
const determineShipmentStatus = (shipment) => {
  if (shipment.isCompleted) return "Completed";
  if (shipment.isDeparted) return "Departed";
  if (shipment.isStarted) return "Started";
  return "Not Started";
};

// In Dashboard.jsx
const filterShipments = (shipments, searchTerm, filterType) => {
  if (!Array.isArray(shipments)) {
    console.warn("Shipments is not an array:", shipments);
    return [];
  }

  let filtered = shipments;

  if (searchTerm) {
    const searchLower = searchTerm.toLowerCase();
    filtered = filtered.filter((shipment) => {
      const originState = shipment.origin?.state?.toLowerCase() || "";
      const destinationState = shipment.destination?.state?.toLowerCase() || "";
      const shipmentId = shipment.shipmentId.toLowerCase();

      return (
        shipmentId.includes(searchLower) ||
        originState.includes(searchLower) ||
        destinationState.includes(searchLower)
      );
    });
  }

  switch (filterType) {
    case "onTime":
      return filtered.filter((s) => s.status.onTime === true);
    case "delayed":
      return filtered.filter((s) => s.status.onTime === false);
    case "highRisk":
      return filtered.filter((s) => s.status.excursion === "High risk");
    case "mediumRisk":
      return filtered.filter((s) => s.status.excursion === "Medium risk");
    case "lowRisk":
      return filtered.filter((s) => s.status.excursion === "none");
    case "detected":
      return filtered.filter((s) => s.status.excursion === "Detected");
    default:
      return filtered;
  }
};

// Helper function to extract state code
const getStateCode = (address) => {
  if (!address) return null;

  if (typeof address === "object") {
    return address.state || null;
  }

  const stateMatch = address.match(/[A-Z]{2}\s*\d{5}/);
  return stateMatch ? stateMatch[0].slice(0, 2) : null;
};

// Calculate statistics
const calculateStats = (shipments) => {
  if (!shipments.length) return defaultStats;

  const uniqueStates = new Set();

  const stats = shipments.reduce(
    (acc, shipment) => {
      const originState = getStateCode(shipment.origin);
      const destState = getStateCode(shipment.destination);

      if (originState) uniqueStates.add(originState);
      if (destState) uniqueStates.add(destState);

      const value = 0; // TODO: Add value calculation when available from API
      const transitTime =
        shipment.shippedDateTime && shipment.etaDateTime
          ? Math.ceil(
              (new Date(shipment.etaDateTime) -
                new Date(shipment.shippedDateTime)) /
                (1000 * 60 * 60 * 24)
            )
          : 0;

      return {
        totalValue: acc.totalValue + value,
        avgTransitTime: acc.avgTransitTime + transitTime,
        onTimeDelivery: {
          current:
            acc.onTimeDelivery.current +
            (determineShipmentStatus(shipment) === "Completed" ? 1 : 0),
          growth: 0, // Calculate based on historical data when available
        },
      };
    },
    {
      totalValue: 0,
      avgTransitTime: 0,
      onTimeDelivery: { current: 0, growth: 0 },
    }
  );

  return {
    ...stats,
    uniqueStates: uniqueStates.size,
    avgTransitTime: stats.avgTransitTime / shipments.length,
  };
};

const ShipmentCard = ({ title, count, iconSrc, statusColor }) => {
  return (
    <div className="flex flex-col self-stretch px-1.5 py-1.5 my-auto rounded-lg border border-solid bg-neutral-100 border-zinc-300 border-opacity-90 min-h-[118px] w-[169px] relative">
      <div className="flex justify-between items-start w-full">
        <span className="text-xs text-gray-600"># shipments</span>
        <img
          loading="lazy"
          src={iconSrc}
          alt=""
          className="object-contain rounded-none w-[21px] h-[21px]"
        />
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl font-bold">
        {count}
      </div>
      <div
        className={`absolute bottom-2 left-0 right-0 text-center text-xs ${statusColor}`}
      >
        {title === "High Risk" && "High risk of excursion"}
        {title === "Medium Risk" && "Medium risk of excursion"}
        {title === "Detected" && "Excursion detected"}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const {
    shipments,
    selectedShipment,
    loading,
    error,
    selectShipment,
    socketStatus,
  } = useShipmentsContext();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  // Select initial shipment if not selected
  useEffect(() => {
    if (shipments.length > 0 && !selectedShipment) {
      selectShipment(shipments[0]);
    }
  }, [shipments, selectedShipment, selectShipment]);

  // Helper function to count shipments by status
  // In Dashboard.jsx
  // Helper function to count shipments by status
  const getShipmentCounts = () => {
    return {
      highRisk: shipments.filter((s) => s.status.excursion === "High risk")
        .length,
      mediumRisk: shipments.filter((s) => s.status.excursion === "Medium risk")
        .length,
      detected: shipments.filter((s) => s.status.excursion === "Detected")
        .length,
    };
  };
  //   if (loading) return <LoadingScreen isInitial={true} />;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  const filteredShipments = filterShipments(shipments, searchTerm, filterType);
  const stats = calculateStats(shipments);

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="flex-shrink-0">
        <SideNavigation />
      </div>

      {/* Main Content Area */}
      <div className="flex-1">
        {/* Top Search and Filter Bar */}
        <div className="flex justify-between px-6 py-4">
          <div className="flex gap-5 self-start text-xs">
            <div className="flex gap-1.5 p-2 rounded-xl bg-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-200">
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/9b30f8f0686b544f78eb034d71066c584d5ec02773c263bb50fc1140aa950ac9"
                alt=""
                className="object-contain shrink-0 aspect-[1.27] w-[19px]"
              />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search shipments"
                className="outline-none bg-transparent text-xs w-full"
              />
            </div>
            <div className="relative">
              <button
                onClick={() => setShowFilterMenu(!showFilterMenu)}
                className="flex items-center gap-3.5 px-2.5 py-2 rounded-xl bg-neutral-100 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <img
                  loading="lazy"
                  src="https://cdn.builder.io/api/v1/image/assets/TEMP/41f2240993e5ef18e77932675aa5af14af6e2b985dec2163045b55b45981104a"
                  alt=""
                  className="object-contain shrink-0 w-[17px] h-[17px]"
                />
                <span>
                  {filterType === "all"
                    ? "All filters"
                    : filterType === "onTime"
                    ? "On Time"
                    : filterType === "delayed"
                    ? "Delayed"
                    : filterType === "highRisk"
                    ? "High Risk"
                    : filterType === "mediumRisk"
                    ? "Medium Risk"
                    : filterType === "lowRisk"
                    ? "Low Risk"
                    : filterType === "detected"
                    ? "Detected"
                    : "All filters"}
                </span>
              </button>

              {/* Filter Dropdown Menu */}
              {showFilterMenu && (
                <div className="absolute top-full mt-2 right-0 w-48 bg-white rounded-xl shadow-lg z-10">
                  <div className="py-1">
                    {[
                      { label: "All Shipments", value: "all" },
                      { label: "On Time", value: "onTime" },
                      { label: "Delayed", value: "delayed" },
                      { label: "High Risk", value: "highRisk" },
                      { label: "Medium Risk", value: "mediumRisk" },
                      { label: "Low Risk", value: "lowRisk" },
                      { label: "Detected", value: "detected" },
                    ].map((option) => (
                      <button
                        key={option.value}
                        className={`block w-full text-left px-4 py-2 text-sm hover:bg-neutral-100 transition-colors ${
                          filterType === option.value ? "bg-neutral-200" : ""
                        }`}
                        onClick={() => {
                          setFilterType(option.value);
                          setShowFilterMenu(false);
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-4">{/* Right side components */}</div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-11 bg-white">
          {/* Left Side - Shipment List and Controls */}
          <div className="col-span-5 p-2 ml-4">
            {/* Title */}
            <div className="flex items-center gap-1.5 ml-1 mb-4">
              <img
                loading="lazy"
                src="https://cdn.builder.io/api/v1/image/assets/TEMP/3d4dc6081b79006f61cb2ce7ee72151d93833ec5be047ec8bd422ea5b61419c5"
                alt=""
                className="object-contain w-[13px] aspect-[1.63]"
              />
              <span className="text-lg font-bold">
                Live shipments requiring your attention
              </span>
            </div>

            {/* Shipment Stats */}
            <div className="grid grid-cols-3 gap-4 mb-12">
              <ShipmentCard
                title="High Risk"
                count={getShipmentCounts().highRisk}
                iconSrc="/icons/exclamation-triangle.svg"
                statusColor="text-red-600"
              />
              <ShipmentCard
                title="Medium Risk"
                count={getShipmentCounts().mediumRisk}
                iconSrc="/icons/exclamation-circle.svg"
                statusColor="text-yellow-600"
              />
              <ShipmentCard
                title="Detected"
                count={getShipmentCounts().detected}
                iconSrc="/icons/alert-circle.svg"
                statusColor="text-purple-600"
              />
            </div>

            {/* Active Shipments Counter */}
            <div className="flex items-center gap-2 mb-3   ml-2">
              <span className="text-base font-bold text-[#514D4D]">
                Active Shipments
              </span>
              <span className="text-sm text-[#514D4D]">
                ({filteredShipments.length} shipments)
              </span>
            </div>

            {/* Shipment List */}
            <div className="w-full">
              <ShipmentList
                shipments={filteredShipments}
                selectedShipment={selectedShipment}
                onShipmentSelect={selectShipment}
              />
            </div>
          </div>

          {/* Right Side - Shipment Details */}
          <div className="col-span-6 p-2">
            <div className="border border-neutral-900 rounded-s p-2 space-y-6">
              <div
                className={`transition-opacity duration-300 ease-in-out ${
                  loading ? "opacity-50" : "opacity-100"
                }`}
              >
                {selectedShipment ? (
                  <>
                    {/* Map and Overview Row */}
                    <div className="flex gap-6 h-[350px] px-2">
                      <div className="flex-1 overflow-auto">
                        <ShipmentOverview shipment={selectedShipment} />
                      </div>
                      <div
                        className="w-[250px] h-full relative z-[999]"
                        style={{ minHeight: 0 }}
                      >
                        <ShipmentMap shipment={selectedShipment} />
                      </div>
                    </div>

                    {/* Bottom Border */}
                    <div className="h-px bg-neutral-600/50 w-full mt-4" />

                    {/* Recommendations */}
                    <div className="transition-all duration-300 ease-in-out">
                      <Recommendations shipment={selectedShipment} />
                    </div>

                    {/* Chain of Custody */}
                    <div className="transition-all duration-300 ease-in-out">
                      <ChainOfCustody
                        shipment={selectedShipment}
                        timeline={selectedShipment.chainOfCustody}
                        onAddUpdate={() => {
                          /* Add update handler */
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-[400px]">
                    {/* <LoadingScreen /> */}
                    loading...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
