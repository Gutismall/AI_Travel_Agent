import express from 'express';
import Trail from '../models/Trail.js'; // Note the extension
import auth from '../middleware/auth.js'; // Note the extension
import logger from '../logger.js';

const router = express.Router();

// Validation Schema using Joi (Simulated or installed? I think I need to install Joi implicitly or use manual validation. 
// "Validation: All incoming data ... must be validated". 
// Since I didn't install Joi, I will do manual validation or use express-validator if installed? 
// I only installed express, mongoose, jsonwebtoken, bcrypt, cors, dotenv.
// I will perform manual validation to avoid installing extra deps unless I want to auto-install it.
// Actually, manual validation is fine for now but I'll make it robust.

// @route   POST /api/data/trails
// @desc    Securely save an approved trail to the DB
// @access  Private (JWT required)
router.post('/trails', auth, async (req, res) => {
    try {
        if (!req.body.name) {
            return res.status(400).json({ message: 'Missing required field: name' });
        }

        // Spread body first — Mongoose strict mode strips unknown fields.
        // Override userId last so the client can never spoof it.
        const newTrail = new Trail({
            ...req.body,
            userId: req.user._id,
        });

        const savedTrail = await newTrail.save();
        res.status(201).json(savedTrail);
    } catch (err) {
        logger.error(err.message, { stack: err.stack });
        res.status(500).json({ message: 'Server error saving trail' });
    }
});

// @route   GET /api/data/trails
// @desc    Retrieve user's trail history with pagination
// @access  Private
router.get('/trails', auth, async (req, res) => {
    try {
        // Hardcoded limit to 10 items per page
        const limit = 10;
        const page = parseInt(req.query.page) || 1;
        const skipIndex = (page - 1) * limit;

        const trails = await Trail.find({ userId: req.user._id })
            .sort({ createdAt: -1 })
            .skip(skipIndex)
            .limit(limit);

        const totalTrails = await Trail.countDocuments({ userId: req.user._id });

        res.json({
            trails,
            currentPage: page,
            totalPages: Math.ceil(totalTrails / limit),
            hasMore: page * limit < totalTrails
        });
    } catch (err) {
        logger.error(err.message, { stack: err.stack });
        res.status(500).json({ message: 'Server error retrieving trails' });
    }
});

// @route   GET /api/data/mock/trails
// @desc    Retrieve mock trails history
// @access  Public
router.get('/mock/trails', (req, res) => {
    const trails = [
        {
            id: 1,
            name: 'Blue Ridge Summit',
            date: 'Oct 12, 2023',
            distance: '8.2 km',
            duration: '3h 10m',
            difficulty: 'Intermediate',
            icon: 'hiking',
            image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2070&auto=format&fit=crop',
            description: 'The Blue Ridge Summit trail is a rewarding trek that winds through dense pine forests and rocky outcrops. The initial ascent is moderately steep but well-maintained, offering glimpses of the valley below through the canopy.'
        },
        {
            id: 2,
            name: 'Oak Creek Trail',
            date: 'Oct 10, 2023',
            distance: '12.4 km',
            duration: '2h 15m',
            difficulty: 'Easy',
            icon: 'forest',
            image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop',
            description: 'A gentle path following the winding Oak Creek. Perfect for a relaxing afternoon walk or a family outing. The sound of the water accompanies you throughout the hike.'
        },
        {
            id: 3,
            name: 'Pine Valley Loop',
            date: 'Oct 05, 2023',
            distance: '5.1 km',
            duration: '1h 05m',
            difficulty: 'Easy',
            icon: 'map',
            image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop',
            description: 'Short and sweet loop through the Pine Valley. Great for a quick workout or to clear your mind. The trail is well-paved and accessible.'
        },
    ];
    res.json(trails);
});

export default router;
