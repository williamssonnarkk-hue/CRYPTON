import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';

interface Event {
  _id: string;
  title: string;
  description: string;
  link: string;
  category: string;
  imageUrl?: string;
}

const Events = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await axios.get('/api/events');
        setEvents(data);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const hackathons = events.filter(e => e.category === 'hackathon');
  const ctfEvents = events.filter(e => e.category === 'ctf');
  const workshops = events.filter(e => e.category === 'workshop');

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

  const EventCard = ({ event }: { event: Event }) => (
    <motion.a
      href={event.link}
      target="_blank"
      rel="noopener noreferrer"
      variants={item}
      whileHover={{ scale: 1.05, rotateY: 5 }}
      className="block bg-black bg-opacity-50 backdrop-blur-md rounded-xl overflow-hidden border border-gray-800 shadow-xl hover:shadow-2xl transition-all"
    >
      {event.imageUrl && (
        <div className="h-48 overflow-hidden">
          <img
            src={event.imageUrl}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
        <p className="text-gray-400 text-sm mb-4">{event.description}</p>
        <div className="flex items-center text-crypton-purple hover:text-crypton-blue transition-colors">
          <span className="text-sm font-medium">Learn More →</span>
        </div>
      </div>
    </motion.a>
  );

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
            Cybersecurity Events
          </h1>
          <p className="text-xl text-gray-300">
            Participate in hackathons, CTF competitions, and workshops to level up your skills
          </p>
        </motion.div>

        <div className="space-y-16">
          <section>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-8"
            >
              <h2 className="text-4xl font-bold text-white mb-2">🏆 Hackathons</h2>
              <p className="text-gray-400">
                Compete in exciting hackathons and showcase your skills
              </p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6"
            >
              {hackathons.slice(0, 3).map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </motion.div>

            <motion.a
              href="https://unstop.com/hackathons"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="inline-block bg-gradient-to-r from-crypton-purple to-crypton-blue text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all"
            >
              Browse More Hackathons →
            </motion.a>
          </section>

          <section>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h2 className="text-4xl font-bold text-white mb-2">🚩 CTF Competitions</h2>
              <p className="text-gray-400">
                Challenge yourself with Capture The Flag events
              </p>
            </motion.div>

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6"
            >
              {ctfEvents.slice(0, 3).map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </motion.div>

            <motion.a
              href="https://unstop.com/competitions?opportunity=Capture%20The%20Flag%20%28CTF%29"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-cyan-600 transition-all"
            >
              Browse More CTF Events →
            </motion.a>
          </section>

          <section>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="mb-8"
            >
              <h2 className="text-4xl font-bold text-white mb-2">🎓 Workshops</h2>
              <p className="text-gray-400">
                Learn from industry experts in hands-on workshops
              </p>
            </motion.div>

            {workshops.length > 0 ? (
              <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {workshops.map((event) => (
                  <EventCard key={event._id} event={event} />
                ))}
              </motion.div>
            ) : (
              <div className="bg-black bg-opacity-50 backdrop-blur-md rounded-xl p-12 border border-gray-800 text-center">
                <p className="text-gray-400 text-lg">
                  Workshops coming soon! Stay tuned for updates.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Events;
