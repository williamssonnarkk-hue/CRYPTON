import express from 'express';
import multer from 'multer';
import { getProfile, updateProfile, uploadProfilePicture } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Not an image! Please upload an image file.'), false);
    }
  }
});

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/upload-picture', protect, upload.single('profilePicture'), uploadProfilePicture);

export default router;
