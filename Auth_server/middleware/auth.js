import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export default async (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ message: 'Access Denied. No token provided.' });
    }

    try {
        // Remove 'Bearer ' prefix if present
        const cleanToken = token.replace('Bearer ', '');
        const verified = jwt.verify(cleanToken, process.env.JWT_SECRET);

        // Optional but recommended: Check if the user STILL exists in the DB
        // This handles cases where a user was deleted but their token is still valid (e.g. unexpired)
        const user = await User.findById(verified._id);
        if (!user) {
            return res.status(401).json({ message: 'User no longer exists' });
        }

        req.user = {
            _id: user._id,
            username: user.username,
            email: user.email
        };
        next();
    } catch (err) {
        res.status(400).json({ message: 'Invalid Token' });
    }
};
