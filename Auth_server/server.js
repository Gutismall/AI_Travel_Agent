import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import dataRoutes from './routes/data.js';
import aiRoutes from './routes/ai.js';
import bcrypt from 'bcrypt';
import User from './models/User.js';
import logger from './logger.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);
app.use('/api/ai', aiRoutes);

// ---------------------------------------------------------------------------
// LLM API Key Validation
// Makes the cheapest possible call to the configured provider to confirm the
// key is valid. Throws if the key is missing or rejected.
// ---------------------------------------------------------------------------
async function validateLLMKey() {
    const provider = process.env.LLM_PROVIDER || 'openai';

    if (provider === 'gemini') {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error('GEMINI_API_KEY is not set in .env');

        const { GoogleGenerativeAI } = await import('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
        // Minimal generation to confirm the key is accepted
        await model.generateContent('ping');
        logger.info('Gemini API key validated successfully');
    } else {
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) throw new Error('OPENAI_API_KEY is not set in .env');

        const OpenAI = (await import('openai')).default;
        const client = new OpenAI({ apiKey });
        // models.list() is a free, token-free call — perfect for key validation
        await client.models.list();
        logger.info('OpenAI API key validated successfully');
    }
}

// ---------------------------------------------------------------------------
// Startup
// ---------------------------------------------------------------------------
async function startServer() {
    // 1. Validate LLM key — exit immediately if invalid
    try {
        logger.info('Validating LLM API key...');
        await validateLLMKey();
    } catch (err) {
        logger.error('LLM API key validation failed — shutting down', { error: err.message });
        process.exit(1);
    }

    // 2. Connect to MongoDB
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        logger.info('Connected to MongoDB');

        // Seed Admin User in Development Mode
        if (process.env.NODE_ENV === 'development') {
            const adminEmail = process.env.ADMIN_EMAIL;
            const adminPassword = process.env.ADMIN_PASSWORD;

            if (!adminEmail || !adminPassword) {
                logger.warn('Admin credentials not found in .env, skipping seed');
            } else {
                try {
                    const existingAdmin = await User.findOne({ email: adminEmail });

                    if (!existingAdmin) {
                        const salt = await bcrypt.genSalt(10);
                        const hashedPassword = await bcrypt.hash(adminPassword, salt);

                        const adminUser = new User({
                            username: 'Admin',
                            email: adminEmail,
                            password: hashedPassword
                        });

                        await adminUser.save();
                        logger.info(`Seeded admin user (${adminEmail})`);
                    } else {
                        logger.info('Admin user already exists');
                    }
                } catch (seedErr) {
                    logger.error('Error seeding admin user', { error: seedErr.message });
                }
            }
        }
    } catch (err) {
        logger.error('MongoDB connection error', { error: err.message });
        process.exit(1);
    }

    // 3. Start HTTP server
    app.listen(PORT, () => {
        logger.info(`Server running on port ${PORT}`);
    });
}

startServer();
