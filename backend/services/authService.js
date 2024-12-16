const axios = require('axios');
const qs = require('qs');

async function getToken() {
    try {
        console.log("🔑 Authenticating with Tive API...");

        const authData = qs.stringify({
            grant_type: 'client_credentials',
            client_id: process.env.TIVE_CLIENT_ID,
            client_secret: process.env.TIVE_API_KEY
        });

        console.log(`📝 Sending auth request to: ${process.env.TIVE_API_URL}authenticate`);
        console.log(`📝 Auth data: ${authData}`);

        const headers = {
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json'
        };

        const response = await axios.post(`${process.env.TIVE_API_URL}authenticate`, authData, { headers });

        console.log(`📝 Response status: ${response.status}`);
        console.log(`📝 Response headers: ${JSON.stringify(response.headers)}`);
        console.log(`📝 Response data: ${JSON.stringify(response.data)}`);

        return response.data.access_token;  // Changed from token to access_token
    } catch (error) {
        console.error('Error fetching token:', error);
        throw new Error('Authentication failed');
    }
}

module.exports = { getToken };