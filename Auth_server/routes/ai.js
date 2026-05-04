import express from 'express';
import auth from '../middleware/auth.js';
import { generateTrailDetails, fetchAllLegs, fetchCityImage } from '../services/trailService.js';
import logger from '../logger.js';

const router = express.Router();

// @route   POST /api/ai/create-routes
// @desc    Generate a trail using LLM + OSRM road routing
// @access  Private (JWT required)
router.post('/create-routes', auth, async (req, res) => {
    try {
        const { trailType, country, city, duration } = req.body;

        if (!trailType || !country || !city || !duration) {
            return res.status(400).json({ message: 'Missing required fields: trailType, country, city, duration' });
        }

        logger.info('Trail generation request received', {
            user: req.user?.username,
            trailType,
            country,
            city,
            duration
        });

        // 1. Generate trail details via LLM
        let result;
        try {
            result = await generateTrailDetails({ trailType, country, city, duration });
        } catch (err) {
            return res.status(500).json({ message: err.message || 'LLM error' });
        }

        // 2. OSRM road routing — one leg per day in parallel
        const legs = await fetchAllLegs(result.waypoints, trailType);

        // 3. Wikipedia city photo
        const imageUrl = await fetchCityImage(city);

        const totalDistance = legs.map(l => parseFloat(l.distance)).filter(Boolean)
            .reduce((sum, d) => sum + d, 0).toFixed(1) + ' km';

        // Merge LLM per-leg text into the OSRM legs
        const enrichedLegs = legs.map((leg, i) => ({
            ...leg,
            directions: result.legs?.[i]?.directions ?? null,
        }));

        const response = {
            waypoints: result.waypoints,
            legs: enrichedLegs,
            totalDistance,
            description: result.description,
            imageUrl
        };

        logger.info('Trail generation response sent', {
            user: req.user?.username,
            city,
            totalDistance,
            days: legs.length,
            hasImage: !!imageUrl
        });

        return res.json(response);

    } catch (err) {
        logger.error('Error in create-routes', { error: err.message });
        res.status(500).json({ message: 'Server error generating trail', error: err.message });
    }
});

export default router;

