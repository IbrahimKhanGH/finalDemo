const tiveService = require('../services/tiveService');

exports.getDeviceStatus = async (req, res, next) => {
    try {
        const { deviceId } = req.params;
        const status = await tiveService.fetchDeviceStatus(deviceId);
        res.json(status);
    } catch (error) {
        next(error);
    }
};