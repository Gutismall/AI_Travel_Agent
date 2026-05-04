import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  password: {
    type: String, // Store the hashed password
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  }
  // Requirements specify "names of the developers" in JWT, keeping it simple here.
  // We can add more fields if needed.
}, { timestamps: true });

export default mongoose.model('User', userSchema);
