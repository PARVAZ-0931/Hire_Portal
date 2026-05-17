const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  userType: { type: String, enum: ['candidate', 'company'], default: 'candidate' },
  profileComplete: { type: Boolean, default: false },
  phone: String,
  location: String,
  skills: [String],
  experience: String,
  education: String,
  createdAt: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
