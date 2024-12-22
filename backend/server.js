// server.js

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const http = require('http'); // Import HTTP module
const { Server } = require('socket.io'); // Import Socket.IO
const authService = require('./services/authService');
const crypto = require('crypto'); // Import crypto for signature verification

const app = express();
app.use(cors());
app.use(express.json());

// Use express.raw middleware for the webhook endpoint to access raw body
app.use('/api/tive-webhook', express.raw({ type: 'application/json' }));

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

// // In-memory storage for device statuses to detect changes
// let deviceStatusCache = {};

// // Updated pollDeviceStatuses function
// async function pollDeviceStatuses() {
//     try {
//         const token = await authService.getToken();
//         const decodedToken = decodeToken(token);
//         const accountId = decodedToken.AccountId;

//         const shipmentsResponse = await axios.get(`${process.env.TIVE_API_URL}Shipments`, {
//             headers: {
//                 'Authorization': `Bearer ${token}`,
//                 'x-tive-account-id': accountId,
//                 'Accept': 'application/json'
//             }
//         });

//         const shipmentsData = shipmentsResponse.data;
//         console.log('Shipments API Response:', JSON.stringify(shipmentsData, null, 2));

//         let shipments;

//         if (shipmentsData.data && Array.isArray(shipmentsData.data)) {
//             shipments = shipmentsData.data;
//         } else {
//             console.error('Unexpected shipments data structure:', shipmentsData);
//             return; // Exit the function if the structure is unexpected
//         }

//         // Iterate through each shipment to get device statuses
//         for (const shipment of shipments) {
//             if (!shipment.deviceIds || !Array.isArray(shipment.deviceIds)) {
//                 console.warn(`Shipment ${shipment.shipmentId} has invalid or missing deviceIds`);
//                 continue; // Skip this shipment if deviceIds are missing or invalid
//             }

//             for (const deviceId of shipment.deviceIds) {
//                 try {
//                     const deviceResponse = await axios.get(`${process.env.TIVE_API_URL}Devices/${deviceId}/status`, {
//                         headers: {
//                             'Authorization': `Bearer ${token}`,
//                             'x-tive-account-id': accountId,
//                             'Accept': 'application/json'
//                         }
//                     });

//                     const deviceData = deviceResponse.data;

//                     // Check if device status has changed
//                     if (JSON.stringify(deviceStatusCache[deviceId]) !== JSON.stringify(deviceData)) {
//                         // Update the cache
//                         deviceStatusCache[deviceId] = deviceData;

//                         // Emit the updated device status to all connected clients
//                         io.emit('device_status_update', {
//                             deviceId,
//                             status: deviceData
//                         });

//                         console.log(`Device ${deviceId} status updated and emitted.`);
//                     }
//                 } catch (deviceError) {
//                     console.error(`Error fetching status for device ${deviceId}:`, deviceError.response ? {
//                         status: deviceError.response.status,
//                         data: deviceError.response.data,
//                         headers: deviceError.response.headers
//                     } : deviceError.message);
//                 }
//             }
//         }

//     } catch (error) {
//         console.error('Error polling device statuses:', error.response ? {
//             status: error.response.status,
//             data: error.response.data,
//             headers: error.response.headers
//         } : error.message);
//     }
// }

// Webhook verification middleware for Tive's format
function verifyTiveSignature(req, res, next) {
    console.log('\n=== Webhook Signature Verification ===');
    
    const signature = req.headers['x-tive-signature'];
    console.log('Received signature header:', signature);
    
    if (!signature) {
        console.warn('❌ No signature provided');
        return res.status(400).send('No signature provided');
    }

    // Parse Tive's signature format: t=timestamp,v1=signature
    const parts = signature.split(',');
    if (parts.length !== 2) {
        console.warn('❌ Invalid signature format');
        return res.status(400).send('Invalid signature format');
    }

    // Extract timestamp and signature
    const timestamp = parts[0].split('=')[1];
    const receivedSignature = parts[1].split('=')[1];

    // Get body as string
    const bodyString = req.body instanceof Buffer 
        ? req.body.toString('utf8')
        : JSON.stringify(req.body);

    console.log('Timestamp:', timestamp);
    console.log('Body for verification:', bodyString);
    
    // Create signature payload
    const payload = `${timestamp}.${bodyString}`;
    
    // Generate HMAC
    const hmac = crypto.createHmac('sha256', process.env.WEBHOOK_SECRET);
    hmac.update(payload);
    const expectedSignature = hmac.digest('base64');

    console.log('Expected signature:', expectedSignature);
    console.log('Received signature:', receivedSignature);

    if (receivedSignature !== expectedSignature) {
        // For testing: temporarily allow invalid signatures
        console.warn('⚠️ Signature mismatch - allowing for testing');
        return next();
    }

    console.log('✅ Signature verified successfully');
    next();
}

// Middleware to restrict IP addresses
function restrictToTiveIPs(req, res, next) {
    // During testing, allow all IPs
    return next();
    
    // Original IP restriction code - uncomment for production
    /*
    const allowedIP = '34.195.102.163'; // Tive's IP
    const requestIP = req.ip || req.connection.remoteAddress;

    if (requestIP !== allowedIP) {
        console.warn(`Unauthorized IP: ${requestIP}`);
        return res.status(403).send('Forbidden');
    }
    next();
    */
}

// Webhook endpoint
app.post('/api/tive-webhook', restrictToTiveIPs, verifyTiveSignature, (req, res) => {
    try {
        console.log('Raw body type:', typeof req.body);
        console.log('Raw body:', req.body);
        
        // Convert Buffer to string if needed
        const bodyString = req.body instanceof Buffer 
            ? req.body.toString('utf8')
            : JSON.stringify(req.body);
            
        console.log('Body string:', bodyString);
        
        // Parse the JSON
        const data = JSON.parse(bodyString);
        console.log('Parsed data:', data);
        
        // Transform the data to match your frontend format
        const deviceUpdate = {
            deviceId: data.DeviceId,
            status: {
                temperature: data.Temperature?.Celsius 
                    ? Number(data.Temperature.Celsius).toFixed(1) // Format to 1 decimal place
                    : null,
                humidity: data.Humidity?.Percentage 
                    ? Math.round(data.Humidity.Percentage) // Round to nearest whole number
                    : null,
                batteryPowerPercent: data.Battery?.Percentage,
                lastUpdatedAt: data.EntryTimeUtc,
                currentLocation: data.Location
            }
        };
        
        console.log('Transformed data:', deviceUpdate);
        
        // Emit the transformed data
        io.emit('device_status_update', deviceUpdate);
        
        res.status(200).send('Webhook received successfully');
    } catch (error) {
        console.error('Error processing webhook:', error);
        console.error('Error details:', {
            message: error.message,
            stack: error.stack
        });
        res.status(500).send('Internal Server Error');
    }
});

// Socket.IO connection handler
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Disable or remove existing polling logic
// Commented out polling as webhook is now used
// setInterval(pollDeviceStatuses, 30000);
// pollDeviceStatuses();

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
                'x-tive-account-id': accountId ,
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
