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

  // Add selectShipment function
  const selectShipment = (shipment) => {
    console.log("Selecting shipment:", shipment);
    setSelectedShipment(shipment);
  };

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const data = await tiveApi.getShipments();
        setShipments(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch shipments.");
      } finally {
        setLoading(false);
      }
    };

    fetchShipments();

    // Initialize WebSocket connection using import.meta.env
    const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000");

    socket.on("connect", () => {
      setSocketStatus("connected");
      console.log("Connected to Socket.IO server.");
    });

    socket.on("disconnect", () => {
      setSocketStatus("disconnected");
      console.log("Disconnected from Socket.IO server.");
    });

    // Listen for device_status_update events from the server
    socket.on("device_status_update", (data) => {
      console.log("Received device status update:", data);
      const { deviceId, status } = data;

      setShipments((prevShipments) =>
        prevShipments.map((shipment) => {
          if (shipment.deviceIds.includes(deviceId)) {
            return {
              ...shipment,
              deviceStatus: {
                ...shipment.deviceStatus,
                temperature: status.temperature 
                  ? Number(status.temperature).toFixed(1)
                  : null,
                humidity: status.humidity 
                  ? Math.round(status.humidity)
                  : null,
                batteryPowerPercent: status.batteryPowerPercent,
                lastUpdatedAt: status.lastUpdatedAt,
                currentLocation: status.currentLocation,
              },
            };
          }
          return shipment;
        })
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Include selectShipment in the context value
  return (
    <ShipmentsContext.Provider value={{ shipments, selectedShipment, selectShipment, loading, error, socketStatus }}>
      {children}
    </ShipmentsContext.Provider>
  );
};
