import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js'; // Note the extension
import RefreshToken from '../models/RefreshToken.js';
import auth from '../middleware/auth.js';
import logger from '../logger.js';

const router = express.Router();

// Helper to generate tokens
const generateTokens = (user) => {
    // Requirement: Issued tokens must contain the names of the developers.
    const payload = {
        _id: user._id,
        username: user.username,
        developers: ["Ari Guterman", "Ariel Halevy"]
    };

    // Access Token (Short-lived, e.g., 15 min or 1 hour)
    // But requirements say "daily silent refresh", so let's make the MAIN access token short lived (e.g. 1h)
    // and the refresh token long lived (e.g. 24h or more).
    // Table says "Return JWT + Refresh Token".

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '30d' }); // 30 days to match TTL

    return { accessToken, refreshToken };
};

// @route   POST /api/auth/register
// @desc    Register new user with salted encryption
// @access  Public
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Validation
        if (!username || !password || !email) {
            return res.status(400).json({ message: 'Username, email and password are required' });
        }

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ message: 'Email already exists' });
        }

        // Hash password (Salted)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ message: 'User created successfully' });
    } catch (err) {
        logger.error(err.message, { stack: err.stack });
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/auth/login
// @desc    Authenticate user and return JWT + Refresh Token
// @access  Public
router.post('/login', async (req, res) => {
    try {
        const { email: rawEmail, password } = req.body;
        const email = rawEmail.toLowerCase();

        // Check user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Validate password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Generate tokens
        const { accessToken, refreshToken } = generateTokens(user);

        // Save refresh token to database
        await RefreshToken.create({
            token: refreshToken,
            userId: user._id
        });

        res.json({ accessToken, refreshToken, user: { id: user._id, username: user.username } });
    } catch (err) {
        logger.error(err.message, { stack: err.stack });
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/auth/refresh
// @desc    Silently refresh the JWT using refresh token from database
// @access  Public (requires valid refresh token)
router.get('/refresh', async (req, res) => {
    const token = req.header('x-refresh-token');

    if (!token) return res.status(401).json({ message: 'No refresh token provided' });

    try {
        // Check if token exists in database (and hasn't been deleted/expired)
        const storedToken = await RefreshToken.findOne({ token });

        if (!storedToken) {
            return res.status(403).json({ message: 'Invalid or expired refresh token' });
        }

        // Verify JWT signature and expiration
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Check if user still exists
        const user = await User.findById(decoded._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Issue new tokens
        const newTokens = generateTokens(user);

        // Token rotation: Delete old refresh token, save new one
        await RefreshToken.deleteOne({ token });
        await RefreshToken.create({
            token: newTokens.refreshToken,
            userId: user._id
        });

        res.json(newTokens);

    } catch (err) {
        return res.status(403).json({ message: 'Invalid or expired refresh token' });
    }
});

// @route   POST /api/auth/logout
// @desc    Logout user by deleting refresh token from database
// @access  Public (requires refresh token)
router.post('/logout', async (req, res) => {
    const token = req.header('x-refresh-token');

    if (!token) {
        return res.status(400).json({ message: 'No refresh token provided' });
    }

    try {
        // Delete the refresh token from database
        const result = await RefreshToken.deleteOne({ token });

        if (result.deletedCount === 0) {
            return res.status(404).json({ message: 'Token not found' });
        }

        res.json({ message: 'Logged out successfully' });
    } catch (err) {
        logger.error(err.message, { stack: err.stack });
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/auth/verify
// @desc    Verify if the current access token is valid
// @access  Requires authentication
router.get('/verify', auth, (req, res) => {
    res.status(200).json({ valid: true, user: req.user });
});

// @route   POST /api/auth/logout-all
// @desc    Logout from all devices by deleting all user's refresh tokens
// @access  Requires authentication
router.post('/logout-all', async (req, res) => {
    const token = req.header('x-refresh-token');

    if (!token) {
        return res.status(400).json({ message: 'No refresh token provided' });
    }

    try {
        // Verify token to get user ID
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Delete ALL refresh tokens for this user
        const result = await RefreshToken.deleteMany({ userId: decoded._id });

        res.json({
            message: 'Logged out from all devices successfully',
            sessionsTerminated: result.deletedCount
        });
    } catch (err) {
        logger.error(err.message, { stack: err.stack });
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
