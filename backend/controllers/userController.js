import User from '../models/User.js';
import initializeFirebase from '../config/firebase.js';
import path from 'path';

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');

    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.username = req.body.username || user.username;
      user.usn = req.body.usn !== undefined ? req.body.usn : user.usn;
      user.bio = req.body.bio !== undefined ? req.body.bio : user.bio;
      user.certifications = req.body.certifications !== undefined ? req.body.certifications : user.certifications;

      // Check if username is being changed and if it's already taken
      if (req.body.username && req.body.username !== user.username) {
        const usernameExists = await User.findOne({ username: req.body.username });
        if (usernameExists) {
          return res.status(400).json({ message: 'Username already taken' });
        }
      }

      const updatedUser = await user.save();

      res.json({
        _id: updatedUser._id,
        username: updatedUser.username,
        email: updatedUser.email,
        usn: updatedUser.usn,
        bio: updatedUser.bio,
        profilePictureUrl: updatedUser.profilePictureUrl,
        certifications: updatedUser.certifications,
      });
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const bucket = initializeFirebase();
    
    if (!bucket) {
      // If Firebase is not configured, save locally
      const user = await User.findById(req.user._id);
      if (user) {
        user.profilePictureUrl = `/uploads/${req.file.filename}`;
        await user.save();
        return res.json({ 
          profilePictureUrl: user.profilePictureUrl,
          message: 'Profile picture uploaded successfully (local storage)' 
        });
      }
    }

    const blob = bucket.file(`profile-pictures/${req.user._id}-${Date.now()}${path.extname(req.file.originalname)}`);
    const blobStream = blob.createWriteStream({
      metadata: {
        contentType: req.file.mimetype,
      },
    });

    blobStream.on('error', (error) => {
      console.error('Upload error:', error);
      res.status(500).json({ message: 'Error uploading file' });
    });

    blobStream.on('finish', async () => {
      await blob.makePublic();
      const publicUrl = `https://storage.googleapis.com/${bucket.name}/${blob.name}`;

      const user = await User.findById(req.user._id);
      if (user) {
        user.profilePictureUrl = publicUrl;
        await user.save();

        res.json({ 
          profilePictureUrl: publicUrl,
          message: 'Profile picture uploaded successfully' 
        });
      }
    });

    blobStream.end(req.file.buffer);
  } catch (error) {
    console.error('Upload profile picture error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};
