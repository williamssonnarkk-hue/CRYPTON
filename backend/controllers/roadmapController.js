import Roadmap from '../models/Roadmap.js';

export const getAllRoadmaps = async (req, res) => {
  try {
    const roadmaps = await Roadmap.find().sort({ roleCategory: 1, roleName: 1 });
    res.json(roadmaps);
  } catch (error) {
    console.error('Get roadmaps error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const getRoadmapsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const roadmaps = await Roadmap.find({ roleCategory: category }).sort({ roleName: 1 });
    
    if (roadmaps.length > 0) {
      res.json(roadmaps);
    } else {
      res.status(404).json({ message: 'No roadmaps found for this category' });
    }
  } catch (error) {
    console.error('Get roadmaps by category error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const createRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.create(req.body);
    res.status(201).json(roadmap);
  } catch (error) {
    console.error('Create roadmap error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};
