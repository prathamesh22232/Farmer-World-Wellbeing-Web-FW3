// server.js (ES Modules)
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import Route Files (✅ ES Modules)
// Import Route Files (✅ ES Modules)
import committeeRoutes from './routes/committeeRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ==============================
// MIDDLEWARE
// ==============================
app.use(cors());
app.use(express.json());

// ==============================
// ROUTE MOUNTING
// ==============================
app.use('/api', committeeRoutes);
app.use('/api', serviceRoutes);

// Health Check / Default Route
app.get('/', (req, res) => {
    res.send("✅ FW3 Backend API is running!");
});

// ==============================
// SERVER START
// ==============================
app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
