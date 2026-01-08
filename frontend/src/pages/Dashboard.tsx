import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const stats = [
    { label: 'Upcoming Events', value: '6+', color: 'from-purple-500 to-pink-500' },
    { label: 'Active Members', value: '150+', color: 'from-blue-500 to-cyan-500' },
    { label: 'Certifications', value: '20+', color: 'from-green-500 to-emerald-500' },
    { label: 'Career Paths', value: '30+', color: 'from-orange-500 to-red-500' },
  ];

  const inspirationalMessages = [
    "🔐 Security is not a product, but a process. Keep learning!",
    "🚀 Every exploit you find makes the internet safer for everyone.",
    "💡 The best hackers are the ones who never stop being curious.",
    "🛡️ Defense is not about building walls, it's about understanding the attackers.",
    "⚡ Your skills today protect tomorrow's digital world.",
  ];

  const randomMessage = inspirationalMessages[Math.floor(Math.random() * inspirationalMessages.length)];

  return (
    <div className="min-h-screen bg-gradient-to-br from-netflix-black via-gray-900 to-crypton-purple pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-bold bg-gradient-to-r from-crypton-purple via-crypton-blue to-purple-400 bg-clip-text text-transparent mb-4">
            Welcome to CRYPTON 2025
          </h1>
          <p className="text-2xl text-gray-300 mb-2">
            Hello, <span className="text-crypton-purple font-bold">{user?.username}</span>! 👋
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg text-gray-400 max-w-2xl mx-auto"
          >
            {randomMessage}
          </motion.p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="bg-black bg-opacity-50 backdrop-blur-md rounded-xl p-6 border border-gray-800 shadow-xl"
            >
              <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <Link to="/events">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-8 cursor-pointer shadow-2xl"
            >
              <h3 className="text-3xl font-bold text-white mb-3">🎯 Explore Events</h3>
              <p className="text-gray-200">
                Discover upcoming hackathons, CTF competitions, and workshops to sharpen your skills.
              </p>
            </motion.div>
          </Link>

          <Link to="/roadmaps">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 cursor-pointer shadow-2xl"
            >
              <h3 className="text-3xl font-bold text-white mb-3">🗺️ Career Roadmaps</h3>
              <p className="text-gray-200">
                Explore detailed career paths in cybersecurity with certifications and learning resources.
              </p>
            </motion.div>
          </Link>

          <Link to="/profile">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-8 cursor-pointer shadow-2xl"
            >
              <h3 className="text-3xl font-bold text-white mb-3">👤 Your Profile</h3>
              <p className="text-gray-200">
                Update your profile, showcase your certifications, and track your progress.
              </p>
            </motion.div>
          </Link>

          <motion.div
            whileHover={{ scale: 1.03 }}
            className="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl p-8 shadow-2xl"
          >
            <h3 className="text-3xl font-bold text-white mb-3">📚 Resources</h3>
            <p className="text-gray-200">
              Access learning materials, practice labs, and community discussions.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-black bg-opacity-50 backdrop-blur-md rounded-xl p-8 border border-gray-800"
        >
          <h3 className="text-2xl font-bold text-white mb-4">🎓 About CRYPTON</h3>
          <p className="text-gray-300 leading-relaxed">
            CRYPTON is a premier cybersecurity club dedicated to fostering a community of security enthusiasts,
            ethical hackers, and future cybersecurity professionals. We provide hands-on learning experiences,
            networking opportunities, and guidance to help you excel in the ever-evolving field of cybersecurity.
            Join us in making the digital world a safer place!
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
