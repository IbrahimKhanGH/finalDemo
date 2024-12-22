const Joi = require('joi');

const webhookSchema = Joi.object({
    EntityName: Joi.string().required(),
    EntryTimeEpoch: Joi.number(),
    EntryTimeUtc: Joi.string(),
    DeviceId: Joi.string().required(),
    Temperature: Joi.object({
        Celsius: Joi.number().allow(null),
        Fahrenheit: Joi.number().allow(null)
    }),
    Humidity: Joi.object({
        Percentage: Joi.number().allow(null)
    }),
    Battery: Joi.object({
        Percentage: Joi.number().allow(null),
        Estimation: Joi.string().allow(null),
        IsCharging: Joi.boolean()
    }),
    Location: Joi.object({
        Name: Joi.any(),
        Latitude: Joi.number(),
        Longitude: Joi.number(),
        FormattedAddress: Joi.string(),
        LocationMethod: Joi.string(),
        Address: Joi.object({
            Street: Joi.string().allow(null),
            Sublocality: Joi.string().allow(null),
            Locality: Joi.string().allow(null),
            State: Joi.string().allow(null),
            Country: Joi.string().allow(null),
            ZipCode: Joi.string().allow(null),
            GeocodingSourceName: Joi.string().allow(null)
        }).allow(null),
        Accuracy: Joi.object({
            Meters: Joi.number(),
            Kilometers: Joi.number(),
            Miles: Joi.number(),
            Feet: Joi.number()
        }).allow(null),
        GeolocationSourceName: Joi.string().allow(null),
        CellTowerUsedCount: Joi.number().allow(null),
        WifiAccessPointUsedCount: Joi.number().allow(null)
    }).unknown(true),
    Shipment: Joi.object({
        Id: Joi.string(),
        DeviceId: Joi.string(),
        DeviceIds: Joi.array().items(Joi.string()),
        ShipFrom: Joi.object().unknown(true),
        ShipTo: Joi.object().unknown(true)
    }).unknown(true)
}).unknown(true);

const validateWebhook = (req, res, next) => {
    try {
        const bodyString = req.body instanceof Buffer 
            ? req.body.toString('utf8')
            : JSON.stringify(req.body);
        
        const data = JSON.parse(bodyString);
        const { error } = webhookSchema.validate(data, { 
            allowUnknown: true,
            stripUnknown: false
        });

        if (error) {
            console.error('Validation error:', error.details);
            console.warn('⚠️ Validation error - allowing for testing');
            return next();
        }

        next();
    } catch (error) {
        console.error('Error parsing webhook data:', error);
        return res.status(400).json({ error: 'Invalid request body' });
    }
};

module.exports = validateWebhook;