const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipmentController');

router.get('/', shipmentController.getAllShipments);
router.get('/:shipmentId', shipmentController.getShipmentDetails);

module.exports = router;