const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const Interview = require('../models/Interview');
const Application = require('../models/Application');
const { v4: uuidv4 } = require('uuid');

// Schedule interview (employer only)
router.post('/schedule', protect, authorize('employer'), async (req, res) => {
  try {
    const { applicationId, scheduledDate, duration, notes } = req.body;

    const application = await Application.findById(applicationId)
      .populate('job', 'employer');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if employer owns the job
    if (application.job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Generate unique meeting ID
    const meetingId = uuidv4();
    const meetingLink = `https://meet.jobportal.com/${meetingId}`;

    const interview = new Interview({
      application: applicationId,
      employer: req.user._id,
      candidate: application.candidate,
      scheduledDate,
      duration: duration || 60,
      meetingLink,
      status: 'scheduled',
      notes
    });

    await interview.save();

    // Update application
    application.status = 'interview_scheduled';
    application.interview = {
      scheduled: true,
      date: scheduledDate,
      meetingLink,
      status: 'scheduled'
    };
    await application.save();

    res.status(201).json({ success: true, interview });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get interviews for current user
router.get('/my-interviews', protect, async (req, res) => {
  try {
    let interviews;
    
    if (req.user.role === 'jobseeker') {
      interviews = await Interview.find({ candidate: req.user._id })
        .populate('employer', 'name email')
        .populate('application', 'job')
        .sort('-scheduledDate');
    } else {
      interviews = await Interview.find({ employer: req.user._id })
        .populate('candidate', 'name email')
        .populate('application', 'job')
        .sort('-scheduledDate');
    }

    res.json({ success: true, interviews });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update interview status
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status, feedback } = req.body;
    const interview = await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({ message: 'Interview not found' });
    }

    // Check authorization
    if (interview.employer.toString() !== req.user._id.toString() &&
        interview.candidate.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    interview.status = status;
    if (feedback) {
      interview.feedback = feedback;
    }
    await interview.save();

    // Update application if interview completed
    if (status === 'completed' && feedback) {
      const application = await Application.findById(interview.application);
      if (feedback.decision === 'selected') {
        application.status = 'accepted';
      } else if (feedback.decision === 'rejected') {
        application.status = 'rejected';
      }
      await application.save();
    }

    res.json({ success: true, interview });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;