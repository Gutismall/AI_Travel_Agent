import mongoose from 'mongoose';

const waypointSchema = new mongoose.Schema({
    name:    { type: String },
    city:    { type: String },
    country: { type: String },
    lat:     { type: Number },
    lng:     { type: Number },
}, { _id: false });

const legSchema = new mongoose.Schema({
    startPoint:    { type: waypointSchema },
    endPoint:      { type: waypointSchema },
    routeGeometry: { type: [[Number]] },   // array of [lat, lng] pairs
    snappedStart:  { type: [Number] },     // [lat, lng]
    snappedEnd:    { type: [Number] },     // [lat, lng]
    distance:      { type: String },
    directions:    { type: String },
}, { _id: false });

const trailDataSchema = new mongoose.Schema({
    description:      { type: String },
    totalDistance:    { type: String },
    routeExplanation: { type: String },
    imageUrl:         { type: String },
    waypoints:        { type: [waypointSchema] },
    legs:             { type: [legSchema] },
}, { _id: false });

const trailSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name:      { type: String, required: true, trim: true },
    duration:  { type: String },
    trailType: { type: String, enum: ['bike', 'walking'] },
    trailData: { type: trailDataSchema, default: () => ({}) },
}, { timestamps: true });

export default mongoose.model('Trail', trailSchema);
