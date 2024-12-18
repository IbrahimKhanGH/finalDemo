// server.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const http = require('http'); // Import HTTP module
const { Server } = require('socket.io'); // Import Socket.IO
const authService = require('./services/authService');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000; // Ensure default is 5000

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO server
const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173', // Frontend's URL
        methods: ['GET', 'POST']
    }
});

// Helper function to decode JWT token
function decodeToken(token) {
    const base64Payload = token.split('.')[1];
    const payload = Buffer.from(base64Payload, 'base64').toString('ascii');
    return JSON.parse(payload);
}

// In-memory storage for device statuses to detect changes
let deviceStatusCache = {};

// Updated pollDeviceStatuses function
async function pollDeviceStatuses() {
    try {
        const token = await authService.getToken();
        const decodedToken = decodeToken(token);
        const accountId = decodedToken.AccountId;

        const shipmentsResponse = await axios.get(`${process.env.TIVE_API_URL}Shipments`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-tive-account-id': accountId,
                'Accept': 'application/json'
            }
        });

        const shipmentsData = shipmentsResponse.data;
        console.log('Shipments API Response:', JSON.stringify(shipmentsData, null, 2));

        let shipments;

        if (shipmentsData.data && Array.isArray(shipmentsData.data)) {
            shipments = shipmentsData.data;
        } else {
            console.error('Unexpected shipments data structure:', shipmentsData);
            return; // Exit the function if the structure is unexpected
        }

        // Iterate through each shipment to get device statuses
        for (const shipment of shipments) {
            if (!shipment.deviceIds || !Array.isArray(shipment.deviceIds)) {
                console.warn(`Shipment ${shipment.shipmentId} has invalid or missing deviceIds`);
                continue; // Skip this shipment if deviceIds are missing or invalid
            }

            for (const deviceId of shipment.deviceIds) {
                try {
                    const deviceResponse = await axios.get(`${process.env.TIVE_API_URL}Devices/${deviceId}/status`, {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                            'x-tive-account-id': accountId,
                            'Accept': 'application/json'
                        }
                    });

                    const deviceData = deviceResponse.data;

                    // Check if device status has changed
                    if (JSON.stringify(deviceStatusCache[deviceId]) !== JSON.stringify(deviceData)) {
                        // Update the cache
                        deviceStatusCache[deviceId] = deviceData;

                        // Emit the updated device status to all connected clients
                        io.emit('device_status_update', {
                            deviceId,
                            status: deviceData
                        });

                        console.log(`Device ${deviceId} status updated and emitted.`);
                    }
                } catch (deviceError) {
                    console.error(`Error fetching status for device ${deviceId}:`, deviceError.response ? {
                        status: deviceError.response.status,
                        data: deviceError.response.data,
                        headers: deviceError.response.headers
                    } : deviceError.message);
                }
            }
        }

    } catch (error) {
        console.error('Error polling device statuses:', error.response ? {
            status: error.response.status,
            data: error.response.data,
            headers: error.response.headers
        } : error.message);
    }
}

// Start polling every 30 seconds
setInterval(pollDeviceStatuses, 30000);

// Initial poll when server starts
pollDeviceStatuses();

// Socket.IO connection handler
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Existing API endpoints...

// Endpoint to fetch all shipments
app.get('/api/shipments', async (req, res) => {
    try {
        const token = await authService.getToken();
        const decodedToken = decodeToken(token);
        const accountId = decodedToken.AccountId; // Get account ID from token

        console.log('Using Account ID:', accountId); // Debug log

        const response = await axios.get(`${process.env.TIVE_API_URL}Shipments`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-tive-account-id': accountId,
                'Accept': 'application/json'
            }
        });

        console.log('Response:', response.data); // Debug log
        res.json(response.data);
    } catch (error) {
        console.error('Error fetching shipments:', error.response ? {
            status: error.response.status,
            data: error.response.data,
            headers: error.response.headers
        } : error.message);
        res.status(500).json({ error: 'Failed to fetch shipments' });
    }
});

// Endpoint to fetch shipment details
app.get('/api/shipments/:shipmentId', async (req, res) => {
    try {
        const token = await authService.getToken();
        const decodedToken = decodeToken(token);
        const accountId = decodedToken.AccountId;
        const { shipmentId } = req.params;

        console.log(`Fetching details for shipment: ${shipmentId}`);

        const response = await axios.get(`${process.env.TIVE_API_URL}Shipments/${shipmentId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-tive-account-id': accountId,
                'Accept': 'application/json'
            }
        });

        console.log('Detailed shipment response:', response.data);
        res.json(response.data);

    } catch (error) {
        console.error('Error fetching shipment details:', error.response ? {
            status: error.response.status,
            data: error.response.data,
            headers: error.response.headers
        } : error.message);
        res.status(error.response?.status || 500).json({
            error: 'Failed to fetch shipment details',
            details: error.response?.data || error.message
        });
    }
});

// Endpoint to fetch device status
app.get('/api/devices/:deviceId/status', async (req, res) => {
    try {
        const token = await authService.getToken();
        const decodedToken = decodeToken(token);
        const accountId = decodedToken.AccountId;
        const { deviceId } = req.params;

        console.log(`Fetching status for device: ${deviceId}`);

        const response = await axios.get(`${process.env.TIVE_API_URL}Devices/${deviceId}/status`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'x-tive-account-id': accountId,
                'Accept': 'application/json'
            }
        });

        console.log('Device status response:', response.data);
        res.json(response.data);

    } catch (error) {
        console.error('Error fetching device status:', error.response ? {
            status: error.response.status,
            data: error.response.data,
            headers: error.response.headers
        } : error.message);
        res.status(error.response?.status || 500).json({
            error: 'Failed to fetch device status',
            details: error.response?.data || error.message
        });
    }
});

// Start the server with Socket.IO
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
