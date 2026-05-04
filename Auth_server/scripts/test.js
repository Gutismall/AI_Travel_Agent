import mongoose from 'mongoose';
import User from '../models/User.js';

mongoose.connect('mongodb://localhost:27017/afeka_hiking_2026').then(async () => {
  const users = await User.find({});
  console.log(users);
  process.exit();
});
