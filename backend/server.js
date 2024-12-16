require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const authService = require('./services/authService');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Helper function to decode JWT token
function decodeToken(token) {
    const base64Payload = token.split('.')[1];
    const payload = Buffer.from(base64Payload, 'base64').toString('ascii');
    return JSON.parse(payload);
}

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
    
    // ERROR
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

// Add this new endpoint to your server.js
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


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});