const axios = require('axios');
const authService = require('./authService');
const decodeToken = require('../utils/decodeToken');

const TIVE_API_URL = process.env.TIVE_API_URL;

const tiveService = {
    fetchAllShipments: async () => {
        const token = await authService.getToken();
        const decodedToken = decodeToken(token);
        const accountId = decodedToken.AccountId;

        const response = await axios.get(`${TIVE_API_URL}Shipments`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-tive-account-id': accountId,
                'Accept': 'application/json'
            }
        });

        if (!response.data.data || !Array.isArray(response.data.data)) {
            throw new Error('Unexpected shipments data structure');
        }

        return response.data;
    },

    fetchShipmentDetails: async (shipmentId) => {
        const token = await authService.getToken();
        const decodedToken = decodeToken(token);
        const accountId = decodedToken.AccountId;

        const response = await axios.get(`${TIVE_API_URL}Shipments/${shipmentId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-tive-account-id': accountId,
                'Accept': 'application/json'
            }
        });

        return response.data;
    },

    fetchDeviceStatus: async (deviceId) => {
        const token = await authService.getToken();
        const decodedToken = decodeToken(token);
        const accountId = decodedToken.AccountId;

        const response = await axios.get(`${TIVE_API_URL}Devices/${deviceId}/status`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-tive-account-id': accountId,
                'Accept': 'application/json'
            }
        });

        return response.data;
    }
};

module.exports = tiveService;