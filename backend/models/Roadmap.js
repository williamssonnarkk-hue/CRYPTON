import mongoose from 'mongoose';

const roadmapSchema = new mongoose.Schema({
  roleCategory: {
    type: String,
    required: [true, 'Please provide role category'],
    enum: [
      'Red Team',
      'Blue Team',
      'Cloud Security',
      'GRC',
      'Digital Forensics & Incident Response',
      'Security Engineering',
      'Identity & Access Management',
      'Security Awareness & Training'
    ]
  },
  roleName: {
    type: String,
    required: [true, 'Please provide role name'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please provide role description']
  },
  skills: [{
    type: String,
    trim: true
  }],
  certifications: [{
    type: String,
    trim: true
  }],
  difficulty: {
    type: String,
    enum: ['Fresher Friendly', 'Intermediate', 'Advanced'],
    default: 'Intermediate'
  },
  timelineMonths: {
    type: Number,
    default: 12
  },
  learningPath: [{
    step: Number,
    title: String,
    description: String,
    duration: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Roadmap = mongoose.model('Roadmap', roadmapSchema);

export default Roadmap;
