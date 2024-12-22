const tiveService = require('../services/tiveService');

exports.getAllShipments = async (req, res, next) => {
    try {
        const shipments = await tiveService.fetchAllShipments();
        res.json(shipments);
    } catch (error) {
        console.error(`Failed to get shipments:`, error);
        next(error);
    }
};

exports.getShipmentDetails = async (req, res, next) => {
    try {
        const { shipmentId } = req.params;
        const shipment = await tiveService.fetchShipmentDetails(shipmentId);
        res.json(shipment);
    } catch (error) {
        console.error(`Failed to get shipment details for ${req.params.shipmentId}:`, error);
        next(error);
    }
};