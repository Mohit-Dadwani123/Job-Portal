const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { protect, authorize } = require('../middleware/auth');
const Application = require('../models/Application');
const Job = require('../models/Job');
const JobSeekerProfile = require('../models/JobSeekerProfile');

// Apply for job (jobseeker only)
router.post('/', protect, authorize('jobseeker'), [
  body('jobId').notEmpty().withMessage('Job ID is required'),
  body('coverLetter').optional(),
  body('expectedSalary').optional()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { jobId, coverLetter, expectedSalary, startDate, additionalInfo } = req.body;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      candidate: req.user._id
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Get candidate profile
    const profile = await JobSeekerProfile.findOne({ user: req.user._id });

    const application = new Application({
      job: jobId,
      candidate: req.user._id,
      candidateProfile: profile?._id,
      coverLetter,
      expectedSalary,
      startDate,
      additionalInfo,
      appliedDate: new Date()
    });

    await application.save();

    // Add application to job
    job.applications.push(application._id);
    await job.save();

    res.status(201).json({ success: true, application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get applications for current user
router.get('/my-applications', protect, async (req, res) => {
  try {
    let applications;
    
    if (req.user.role === 'jobseeker') {
      applications = await Application.find({ candidate: req.user._id })
        .populate('job', 'title location company salary type')
        .sort('-appliedDate');
    } else if (req.user.role === 'employer') {
      const jobs = await Job.find({ employer: req.user._id });
      const jobIds = jobs.map(job => job._id);
      applications = await Application.find({ job: { $in: jobIds } })
        .populate('job', 'title location company')
        .populate('candidate', 'name email')
        .populate('candidateProfile')
        .sort('-appliedDate');
    }

    res.json({ success: true, applications });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update application status (employer only)
router.put('/:id/status', protect, authorize('employer'), [
  body('status').isIn(['pending', 'reviewed', 'accepted', 'rejected', 'interview_scheduled'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const application = await Application.findById(req.params.id)
      .populate('job', 'employer');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if employer owns the job
    if (application.job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }

    application.status = req.body.status;
    if (req.body.status === 'reviewed') {
      application.reviewedDate = new Date();
    }
    application.notes = req.body.notes || application.notes;
    await application.save();

    res.json({ success: true, application });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;