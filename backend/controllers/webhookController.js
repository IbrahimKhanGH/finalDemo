exports.handleWebhook = (req, res) => {
    try {
        const bodyString = req.body instanceof Buffer 
            ? req.body.toString('utf8')
            : JSON.stringify(req.body);
        
        const data = JSON.parse(bodyString);
        console.log('Parsed Webhook Data:', data);

        // Transform data to match frontend expectations
        const deviceUpdate = {
            deviceId: data.DeviceId,
            status: {
                temperature: data.Temperature?.Celsius,
                humidity: data.Humidity?.Percentage,
                batteryPowerPercent: data.Battery?.Percentage,
                lastUpdatedAt: data.EntryTimeUtc,
                currentLocation: {
                    latitude: data.Location?.Latitude,
                    longitude: data.Location?.Longitude,
                    formattedAddress: data.Location?.FormattedAddress,
                    // Add additional location details if needed by frontend
                    accuracy: data.Location?.Accuracy,
                    locationMethod: data.Location?.LocationMethod
                }
            }
        };

        console.log('Transformed device update:', deviceUpdate);

        // Access io from the app instance
        const io = req.app.get('io');
        if (io) {
            io.emit('device_status_update', deviceUpdate);
            console.log('Emitted device_status_update event with transformed data');
        } else {
            console.warn('Socket.IO not initialized');
        }

        res.status(200).send('Webhook received successfully');
    } catch (error) {
        console.error('Error processing webhook:', error);
        res.status(500).send('Internal Server Error');
    }
};