import express from 'express';
import cors from 'cors';
import { kitchenRouter } from './routes/kitchen.js';
import { ngoRouter } from './routes/ngo.js';
import { visionRouter } from './routes/vision.js';
import { telemetryRouter } from './routes/telemetry.js';
import { contactRouter } from './routes/contact.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API Route Mounts
app.use('/api/kitchen', kitchenRouter);
app.use('/api/ngo', ngoRouter);
app.use('/api/vision', visionRouter);
app.use('/api/telemetry', telemetryRouter);
app.use('/api/contact', contactRouter);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'healthy',
    service: 'AnnaData Circular Food Grid Core API',
    version: '2.0.0',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 AnnaData Core API Server active on http://localhost:${PORT}`);
});
