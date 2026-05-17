const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  company: String,
  companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  companyDescription: String,
  location: String,
  salary: String,
  type: String,
  requirements: [String],
  applicants: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Job', JobSchema);
