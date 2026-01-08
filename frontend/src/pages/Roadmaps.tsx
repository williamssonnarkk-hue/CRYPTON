import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

interface Roadmap {
  _id: string;
  roleCategory: string;
  roleName: string;
  description: string;
  skills: string[];
  certifications: string[];
  difficulty: string;
  timelineMonths: number;
  learningPath?: Array<{
    step: number;
    title: string;
    description: string;
    duration: string;
  }>;
}

const Roadmaps = () => {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [expandedRole, setExpandedRole] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoadmaps = async () => {
      try {
        const { data } = await axios.get('/api/roadmaps');
        setRoadmaps(data);
      } catch (error) {
        console.error('Error fetching roadmaps:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmaps();
  }, []);

  const categories = [
    'Red Team',
    'Blue Team',
    'Cloud Security',
    'GRC',
    'Digital Forensics & Incident Response',
    'Security Engineering',
    'Identity & Access Management',
    'Security Awareness & Training'
  ];

  const getRoadmapsByCategory = (category: string) => {
    return roadmaps.filter(r => r.roleCategory === category);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Fresher Friendly':
        return 'bg-green-500';
      case 'Intermediate':
        return 'bg-yellow-500';
      case 'Advanced':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Red Team': 'from-red-600 to-pink-600',
      'Blue Team': 'from-blue-600 to-cyan-600',
      'Cloud Security': 'from-purple-600 to-indigo-600',
      'GRC': 'from-green-600 to-emerald-600',
      'Digital Forensics & Incident Response': 'from-orange-600 to-red-600',
      'Security Engineering': 'from-yellow-600 to-orange-600',
      'Identity & Access Management': 'from-teal-600 to-cyan-600',
      'Security Awareness & Training': 'from-pink-600 to-purple-600'
    };
    return colors[category] || 'from-gray-600 to-gray-700';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-netflix-black via-gray-900 to-crypton-purple flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-crypton-purple"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-netflix-black via-gray-900 to-crypton-purple pt-20 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold bg-gradient-to-r from-crypton-purple to-crypton-blue bg-clip-text text-transparent mb-4">
            Career Roadmaps
          </h1>
          <p className="text-xl text-gray-300">
            Explore comprehensive career paths in cybersecurity with certifications and learning resources
          </p>
        </motion.div>

        <div className="space-y-6">
          {categories.map((category, categoryIndex) => {
            const categoryRoadmaps = getRoadmapsByCategory(category);
            if (categoryRoadmaps.length === 0) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="bg-black bg-opacity-50 backdrop-blur-md rounded-xl border border-gray-800 overflow-hidden"
              >
                <motion.button
                  onClick={() => setExpandedCategory(expandedCategory === category ? null : category)}
                  className={`w-full p-6 text-left bg-gradient-to-r ${getCategoryColor(category)} hover:opacity-90 transition-opacity`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-white mb-1">{category}</h2>
                      <p className="text-gray-200 text-sm">{categoryRoadmaps.length} roles available</p>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedCategory === category ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-white text-3xl"
                    >
                      ▼
                    </motion.div>
                  </div>
                </motion.button>

                <AnimatePresence>
                  {expandedCategory === category && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 space-y-4">
                        {categoryRoadmaps.map((roadmap) => (
                          <div key={roadmap._id} className="bg-gray-900 bg-opacity-50 rounded-lg border border-gray-700">
                            <button
                              onClick={() => setExpandedRole(expandedRole === roadmap._id ? null : roadmap._id)}
                              className="w-full p-4 text-left hover:bg-gray-800 hover:bg-opacity-30 transition-colors rounded-lg"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center gap-3 mb-2">
                                    <h3 className="text-xl font-bold text-white">{roadmap.roleName}</h3>
                                    <span className={`${getDifficultyColor(roadmap.difficulty)} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                                      {roadmap.difficulty}
                                    </span>
                                  </div>
                                  <p className="text-gray-400 text-sm mb-2">{roadmap.description}</p>
                                  <div className="flex items-center gap-4 text-sm text-gray-500">
                                    <span>⏱️ {roadmap.timelineMonths} months</span>
                                    <span>📜 {roadmap.certifications.length} certifications</span>
                                    <span>🛠️ {roadmap.skills.length} skills</span>
                                  </div>
                                </div>
                                <motion.div
                                  animate={{ rotate: expandedRole === roadmap._id ? 180 : 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="text-crypton-purple text-2xl ml-4"
                                >
                                  ▼
                                </motion.div>
                              </div>
                            </button>

                            <AnimatePresence>
                              {expandedRole === roadmap._id && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.3 }}
                                  className="border-t border-gray-700"
                                >
                                  <div className="p-6 space-y-6">
                                    <div>
                                      <h4 className="text-lg font-bold text-crypton-purple mb-3">📋 Required Skills</h4>
                                      <div className="flex flex-wrap gap-2">
                                        {roadmap.skills.map((skill, index) => (
                                          <span
                                            key={index}
                                            className="bg-crypton-purple bg-opacity-20 text-crypton-purple px-3 py-1 rounded-full text-sm border border-crypton-purple"
                                          >
                                            {skill}
                                          </span>
                                        ))}
                                      </div>
                                    </div>

                                    <div>
                                      <h4 className="text-lg font-bold text-crypton-blue mb-3">🎓 Recommended Certifications</h4>
                                      <div className="space-y-2">
                                        {roadmap.certifications.map((cert, index) => (
                                          <div
                                            key={index}
                                            className="bg-crypton-blue bg-opacity-10 border border-crypton-blue text-crypton-blue px-4 py-2 rounded-lg"
                                          >
                                            {cert}
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    {roadmap.learningPath && roadmap.learningPath.length > 0 && (
                                      <div>
                                        <h4 className="text-lg font-bold text-green-500 mb-3">🗺️ Learning Path</h4>
                                        <div className="space-y-3">
                                          {roadmap.learningPath.map((step) => (
                                            <div
                                              key={step.step}
                                              className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-4"
                                            >
                                              <div className="flex items-start gap-3">
                                                <div className="bg-green-500 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                                                  {step.step}
                                                </div>
                                                <div className="flex-1">
                                                  <h5 className="text-white font-bold mb-1">{step.title}</h5>
                                                  <p className="text-gray-400 text-sm mb-2">{step.description}</p>
                                                  <span className="text-green-500 text-xs font-medium">
                                                    ⏱️ Duration: {step.duration}
                                                  </span>
                                                </div>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Roadmaps;
