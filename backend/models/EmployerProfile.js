const mongoose = require('mongoose');

const employerProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  companyName: {
    type: String,
    required: true
  },
  companySize: String,
  industry: String,
  companyWebsite: String,
  companyLogo: {
    url: String,
    publicId: String
  },
  companyDescription: String,
  headquarters: String,
  foundedYear: Number,
  contactPerson: {
    name: String,
    email: String,
    phone: String,
    position: String
  },
  socialLinks: {
    linkedin: String,
    twitter: String,
    facebook: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('EmployerProfile', employerProfileSchema);