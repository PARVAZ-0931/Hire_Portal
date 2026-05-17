const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');

// Submit application
router.post('/', async (req, res) => {
  try {
    const { jobId, userId, userEmail } = req.body;
    const app = new Application({ jobId, userId, userEmail });
    await app.save();

    // increment applicants count on job
    await Job.findByIdAndUpdate(jobId, { $inc: { applicants: 1 } });

    res.status(201).json({ id: app._id, message: 'Application submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get applications for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.params.userId }).populate('jobId').lean();
    const mapped = applications.map(a => ({
      id: a._id,
      jobId: a.jobId?._id,
      jobTitle: a.jobId?.title,
      companyName: a.jobId?.company,
      location: a.jobId?.location,
      status: a.status,
      appliedAt: a.appliedAt
    }));
    res.json(mapped);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get applications for a job
router.get('/job/:jobId', async (req, res) => {
  try {
    const applications = await Application.find({ jobId: req.params.jobId }).lean();
    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update application status
router.put('/:id', async (req, res) => {
  try {
    const { status } = req.body;
    await Application.findByIdAndUpdate(req.params.id, { status, updatedAt: new Date() });
    res.json({ message: 'Application updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete application
router.delete('/:id', async (req, res) => {
  try {
    await Application.findByIdAndDelete(req.params.id);
    res.json({ message: 'Application deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
