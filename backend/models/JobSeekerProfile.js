const mongoose = require('mongoose');

const jobSeekerProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  personalInfo: {
    fullName: String,
    email: String,
    phone: String,
    location: String,
    dateOfBirth: Date,
    profilePicture: {
      url: String,
      publicId: String
    }
  },
  professionalInfo: {
    currentTitle: String,
    experience: Number,
    currentSalary: String,
    noticePeriod: String,
    preferredLocations: [String]
  },
  education: [{
    degree: String,
    institution: String,
    year: String,
    grade: String
  }],
  workExperience: [{
    title: String,
    company: String,
    startDate: Date,
    endDate: Date,
    current: Boolean,
    description: String
  }],
  skills: [String],
  certifications: [{
    name: String,
    issuer: String,
    year: String
  }],
  languages: [{
    language: String,
    proficiency: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Native']
    }
  }],
  socialLinks: {
    linkedin: String,
    github: String,
    portfolio: String
  },
  resume: {
    url: String,
    publicId: String
  },
  coverLetter: String,
  aboutMe: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('JobSeekerProfile', jobSeekerProfileSchema);