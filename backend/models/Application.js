const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true
  },
  candidate: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  candidateProfile: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'JobSeekerProfile'
  },
  coverLetter: String,
  expectedSalary: String,
  startDate: Date,
  additionalInfo: String,
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'accepted', 'rejected', 'interview_scheduled'],
    default: 'pending'
  },
  appliedDate: {
    type: Date,
    default: Date.now
  },
  reviewedDate: Date,
  notes: String,
  interview: {
    scheduled: Boolean,
    date: Date,
    meetingLink: String,
    status: {
      type: String,
      enum: ['pending', 'scheduled', 'completed', 'cancelled'],
      default: 'pending'
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Application', applicationSchema);