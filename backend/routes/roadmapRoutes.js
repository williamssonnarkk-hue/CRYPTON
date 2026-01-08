import express from 'express';
import { getAllRoadmaps, getRoadmapsByCategory, createRoadmap } from '../controllers/roadmapController.js';

const router = express.Router();

router.get('/', getAllRoadmaps);
router.get('/category/:category', getRoadmapsByCategory);
router.post('/', createRoadmap);

export default router;
