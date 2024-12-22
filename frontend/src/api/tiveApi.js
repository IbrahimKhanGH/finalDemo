// src/api/tiveApi.js

import axios from "axios";

const BASE_URL = "http://localhost:5000/api"; // Update as needed

export const tiveApi = {
  // Fetch all shipments
  getShipments: async () => {
    try {
      const response = await axios.get(`${BASE_URL}/shipments`);
      console.log("🔄 Raw Shipments Data:", response.data);
      
      // Map shipments and fetch device status for each
      const mappedShipments = await Promise.all(
        response.data.data.map(async (shipment) => {
          const mapped = tiveApi.mapShipment(shipment);
          
          // Fetch device status if deviceIds exist
          if (mapped.deviceIds && mapped.deviceIds.length > 0) {
            try {
              const deviceStatus = await tiveApi.getDeviceStatus(mapped.deviceIds[0]);
              mapped.deviceStatus = {
                deviceId: mapped.deviceIds[0],
                batteryLevel: deviceStatus.batteryPowerPercent,
                humidity: deviceStatus.humidity 
                  ? Math.round(deviceStatus.humidity)
                  : null,
                temperature: deviceStatus.temperature 
                  ? Number(deviceStatus.temperature).toFixed(1)
                  : null,
                lastUpdatedAt: deviceStatus.lastUpdatedAt,
                estimatedBatteryLife: deviceStatus.estimatedBatteryLifeMinutes
              };
            } catch (error) {
              console.warn(`Failed to fetch device status for shipment ${mapped.shipmentId}:`, error);
            }
          }
          
          return mapped;
        })
      );

      return mappedShipments;
    } catch (error) {
      console.error("Error fetching shipments:", error);
      throw error;
    }
  },

  // Fetch shipment details
  getShipmentDetails: async (shipmentId) => {
    try {
      const response = await axios.get(`${BASE_URL}/shipments/${shipmentId}`);
      console.log(`🔄 Shipment Details for ${shipmentId}:`, response.data);
      const shipment = tiveApi.mapShipment(response.data);

      // Fetch device status
      if (shipment.deviceIds.length > 0) {
        const deviceStatus = await tiveApi.getDeviceStatus(
          shipment.deviceIds[0]
        );
        shipment.battery = deviceStatus.batteryPowerPercent;
        shipment.humidity = deviceStatus.humidity;
        shipment.temperature = deviceStatus.temperature;
        shipment.lastUpdatedAt = deviceStatus.lastUpdatedAt;
      }

      // Optionally, fetch chain of custody if available
      // shipment.chainOfCustody = await tiveApi.getChainOfCustody(shipmentId);

      return shipment;
    } catch (error) {
      console.error(
        `Error fetching shipment details for ${shipmentId}:`,
        error
      );
      throw error;
    }
  },

  // Fetch device status
  getDeviceStatus: async (deviceId) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/devices/${deviceId}/status`
      );
      console.log(`🔄 Device Status for ${deviceId}:`, response.data);
      return response.data;
    } catch (error) {
      console.error(`Error fetching device status for ${deviceId}:`, error);
      throw error;
    }
  },

  // Optional: Fetch chain of custody
  // getChainOfCustody: async (shipmentId) => { /* ... */ },

  // Mapping function for shipments
  mapShipment: (data) => {
    const hasShipmentLegs =
      Array.isArray(data.shipmentLegs) && data.shipmentLegs.length > 0;
    const firstLeg = hasShipmentLegs ? data.shipmentLegs[0] : null;

    return {
      shipmentId: data.shipmentId,
      publicShipmentId: data.publicShipmentId,
      deviceIds: data.deviceIds || [],
      origin: firstLeg
        ? {
            address: firstLeg.fromAddress,
            coordinates: firstLeg.fromCoordinates,
          }
        : undefined,
      destination: firstLeg
        ? {
            address: firstLeg.toAddress,
            coordinates: firstLeg.toCoordinates,
          }
        : undefined,
      currentLocation: data.lastLocation,
      shippedDateTime: data.shipFromDate,
      etaDateTime: data.etaDate,
      isCompleted: data.isCompleted,
      isDeparted: data.isDeparted,
      isShared: data.isShared,
      isStarted: data.isStarted,
      deviceStatus: {
        batteryLevel: null,
        humidity: null,
        temperature: null,
        lastUpdatedAt: null,
        estimatedBatteryLife: null,
        deviceId: null
      },
      status: {
        excursion: data.status?.excursion || 'none',
        onTime: data.status?.onTime || true
      },
      chainOfCustody: [],
    };
  },

  // Add a utility function for formatting values
  formatters: {
    temperature: (value) => value ? `${Number(value).toFixed(1)}°C` : 'N/A',
    humidity: (value) => value ? `${Math.round(value)}%` : 'N/A',
    getRangeStatus: (value, { min, max }) => {
      if (!value) return 'Unknown';
      value = Number(value);
      if (value < min) return 'Low';
      if (value > max) return 'High';
      return 'Normal';
    }
  }
};
