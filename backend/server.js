require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const http = require('http');
const initializeSocket = require('./socket');
const verifyTiveSignature = require('./middlewares/verifyTiveSignature');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// Trust proxy - Add this line before other middleware
app.set('trust proxy', 1);

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // max requests per IP
    message: 'Too many requests from this IP, please try again later.'
});
app.use(limiter);

// Routes
const shipmentsRoutes = require('./routes/shipments');
const devicesRoutes = require('./routes/devices');

app.use('/api/shipments', shipmentsRoutes);
app.use('/api/devices', devicesRoutes);

// Webhook Route
const validateWebhook = require('./middlewares/validateWebhook');
const webhookController = require('./controllers/webhookController');
app.use('/api/tive-webhook', express.raw({ type: 'application/json' }), verifyTiveSignature, validateWebhook, webhookController.handleWebhook);

// Error Handling Middleware
app.use(errorHandler);

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = initializeSocket(server);

// Make io accessible in routes/controllers if needed
app.set('io', io);

// Start the server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});