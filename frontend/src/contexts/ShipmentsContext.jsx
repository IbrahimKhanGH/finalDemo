// src/contexts/ShipmentsContext.jsx

import React, { createContext, useContext, useState, useEffect } from "react";
import { tiveApi } from "../api/tiveApi";
import { io } from "socket.io-client";

// Create the context
const ShipmentsContext = createContext();

// Custom hook to use the context
export const useShipmentsContext = () => {
  return useContext(ShipmentsContext);
};

// Provider component
export const ShipmentsProvider = ({ children }) => {
  const [shipments, setShipments] = useState([]);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [socketStatus, setSocketStatus] = useState("disconnected");

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const data = await tiveApi.getShipments();
        setShipments(data);
        if (data.length > 0) {
          setSelectedShipment(data[0]); // Select the first shipment by default
        }
      } catch (err) {
        console.error(err);
        setError("Failed to fetch shipments.");
      } finally {
        setLoading(false);
      } 
    };

    fetchShipments();

    // Initialize WebSocket connection
    const socket = io("http://localhost:5000"); // Update with your backend URL

    socket.on("connect", () => setSocketStatus("connected"));
    socket.on("disconnect", () => setSocketStatus("disconnected"));
    // frontend/src/contexts/ShipmentsContext.jsx
    socket.on("sensor_update", (data) => {
      console.log("Received sensor update:", data);
      setShipments((prevShipments) =>
        prevShipments.map((shipment) =>
          shipment.deviceIds.includes(data.deviceId)
            ? {
                ...shipment,
                deviceStatus: {
                  ...shipment.deviceStatus,
                  batteryLevel: data.batteryPercent,
                  humidity: data.humidity,
                  temperature: data.temperature,
                  lastUpdatedAt: new Date().toISOString(),
                },
              }
            : shipment
        )
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const selectShipment = (shipment) => {
    setSelectedShipment(shipment);
  };

  const value = {
    shipments,
    selectedShipment,
    loading,
    error,
    selectShipment,
    socketStatus,
  };

  return (
    <ShipmentsContext.Provider value={value}>
      {children}
    </ShipmentsContext.Provider>
  );
};
