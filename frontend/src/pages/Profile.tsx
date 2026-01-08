import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    username: user?.username || '',
    usn: user?.usn || '',
    bio: user?.bio || '',
    certifications: user?.certifications || [],
  });

  const [newCert, setNewCert] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddCertification = () => {
    if (newCert.trim()) {
      setFormData({
        ...formData,
        certifications: [...formData.certifications, newCert.trim()],
      });
      setNewCert('');
    }
  };

  const handleRemoveCertification = (index: number) => {
    setFormData({
      ...formData,
      certifications: formData.certifications.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const { data } = await axios.put('/api/user/profile', formData);
      updateUser(data);
      setSuccess('Profile updated successfully!');
      setIsEditing(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Image size should be less than 5MB');
      return;
    }

    setError('');
    setUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append('profilePicture', file);

      const { data } = await axios.post('/api/user/upload-picture', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      updateUser({ profilePictureUrl: data.profilePictureUrl });
      setSuccess('Profile picture updated successfully!');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to upload image');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      usn: user?.usn || '',
      bio: user?.bio || '',
      certifications: user?.certifications || [],
    });
    setIsEditing(false);
    setError('');
    setSuccess('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-netflix-black via-gray-900 to-crypton-purple pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-crypton-purple to-crypton-blue bg-clip-text text-transparent mb-4">
            Your Profile
          </h1>
          <p className="text-xl text-gray-300">
            Manage your information and showcase your achievements
          </p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-red-500 bg-opacity-20 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6"
          >
            {error}
          </motion.div>
        )}

        {success && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-green-500 bg-opacity-20 border border-green-500 text-green-500 px-4 py-3 rounded-lg mb-6"
          >
            {success}
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-black bg-opacity-50 backdrop-blur-md rounded-xl border border-gray-800 overflow-hidden"
        >
          <div className="p-8">
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="flex flex-col items-center">
                <div className="relative">
                  {user?.profilePictureUrl ? (
                    <img
                      src={user.profilePictureUrl}
                      alt={user.username}
                      className="w-32 h-32 rounded-full object-cover border-4 border-crypton-purple"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-crypton-purple to-crypton-blue flex items-center justify-center text-white text-4xl font-bold">
                      {user?.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                  {uploadingImage && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
                    </div>
                  )}
                </div>
                <label
                  htmlFor="profilePicture"
                  className="mt-4 cursor-pointer bg-crypton-purple text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                >
                  Change Picture
                </label>
                <input
                  id="profilePicture"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </div>

              <div className="flex-1">
                {!isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-3xl font-bold text-white mb-1">{user?.username}</h2>
                      <p className="text-gray-400">{user?.email}</p>
                    </div>

                    {user?.usn && (
                      <div>
                        <span className="text-gray-500 text-sm">USN:</span>
                        <p className="text-white">{user.usn}</p>
                      </div>
                    )}

                    {user?.bio && (
                      <div>
                        <span className="text-gray-500 text-sm">Bio:</span>
                        <p className="text-white mt-1">{user.bio}</p>
                      </div>
                    )}

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setIsEditing(true)}
                      className="bg-crypton-purple text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors"
                    >
                      Edit Profile
                    </motion.button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Username
                      </label>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-700 bg-gray-900 bg-opacity-50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-crypton-purple"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        USN (Optional)
                      </label>
                      <input
                        type="text"
                        name="usn"
                        value={formData.usn}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-700 bg-gray-900 bg-opacity-50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-crypton-purple"
                        placeholder="Enter your USN"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Bio (Optional)
                      </label>
                      <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-3 py-2 border border-gray-700 bg-gray-900 bg-opacity-50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-crypton-purple"
                        placeholder="Tell us about yourself"
                      />
                    </div>

                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="bg-crypton-purple text-white px-6 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors disabled:opacity-50"
                      >
                        {loading ? 'Saving...' : 'Save Changes'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={handleCancel}
                        className="bg-gray-700 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                      >
                        Cancel
                      </motion.button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="border-t border-gray-700 pt-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-white">🎓 Certifications</h3>
              </div>

              {isEditing && (
                <div className="mb-4 flex gap-2">
                  <input
                    type="text"
                    value={newCert}
                    onChange={(e) => setNewCert(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddCertification())}
                    placeholder="Add a certification"
                    className="flex-1 px-3 py-2 border border-gray-700 bg-gray-900 bg-opacity-50 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-crypton-purple"
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={handleAddCertification}
                    className="bg-crypton-blue text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Add
                  </motion.button>
                </div>
              )}

              {formData.certifications.length > 0 ? (
                <div className="space-y-2">
                  {formData.certifications.map((cert, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between bg-crypton-purple bg-opacity-20 border border-crypton-purple text-crypton-purple px-4 py-3 rounded-lg"
                    >
                      <span>{cert}</span>
                      {isEditing && (
                        <button
                          onClick={() => handleRemoveCertification(index)}
                          className="text-red-500 hover:text-red-400 font-bold"
                        >
                          ✕
                        </button>
                      )}
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-center py-8">
                  {isEditing ? 'Add your first certification!' : 'No certifications added yet.'}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
