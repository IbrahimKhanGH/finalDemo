const crypto = require('crypto');
require('dotenv').config(); // This will load your .env variables

// Get webhook secret from .env (you'll need to add this)
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

// Sample payload (this matches your actual device data)
const payload = {
  deviceId: "869267073577483",
  status: {
    temperature: 20.39,
    humidity: 58.6,
    batteryPowerPercent: 73,
    lastUpdatedAt: "2024-12-20T23:30:59",
    currentLocation: {
      coordinates: { 
        latitude: 37.748082, 
        longitude: -122.432051 
      },
      address: {
        street: '4119-4121 26th Street',
        locality: 'San Francisco',
        state: 'California',
        country: 'United States',
        postalCode: '94131'
      }
    }
  }
};

// Generate timestamp and signature
const timestamp = Math.floor(Date.now() / 1000);
const stringPayload = JSON.stringify(payload);
const signaturePayload = `${timestamp}.${stringPayload}`;

const hmac = crypto.createHmac('sha256', WEBHOOK_SECRET);
hmac.update(signaturePayload);
const signature = hmac.digest('base64');

console.log('\n=== Webhook Test Values ===\n');
console.log('1. Add this header in Postman:');
console.log('Header Name: x-tive-signature');
console.log(`Header Value: timestamp=${timestamp},signature=${signature}`);
console.log('\n2. Use this as the request body:');
console.log(stringPayload);
console.log('\n3. Send POST request to:');
console.log('http://localhost:5000/api/tive-webhook');