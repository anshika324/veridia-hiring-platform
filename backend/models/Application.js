const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  // Personal Information
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  
  // Education
  education: {
    degree: {
      type: String,
      required: [true, 'Degree is required']
    },
    institution: {
      type: String,
      required: [true, 'Institution is required']
    },
    graduationYear: {
      type: Number,
      required: [true, 'Graduation year is required']
    },
    gpa: String
  },
  
  // Experience
  experience: [{
    company: String,
    position: String,
    startDate: Date,
    endDate: Date,
    current: Boolean,
    description: String
  }],
  
  // Skills & Additional Info
  skills: [String],
  portfolioUrl: String,
  linkedinUrl: String,
  githubUrl: String,
  resumeUrl: String,
  coverLetter: String,
  
  // Position Applied For
  position: {
    type: String,
    required: [true, 'Position is required']
  },
  
  // Application Status
  status: {
    type: String,
    enum: ['pending', 'reviewing', 'shortlisted', 'interview', 'rejected', 'accepted'],
    default: 'pending'
  },
  
  // HR Notes
  hrNotes: String,
  
  // Timestamps
  submittedAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
applicationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Application', applicationSchema);