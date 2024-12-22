const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/deviceController');

router.get('/:deviceId/status', deviceController.getDeviceStatus);

module.exports = router;