import Event from '../models/Event.js';

export const getAllEvents = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    
    const events = await Event.find(filter).sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const createEvent = async (req, res) => {
  try {
    const { title, description, link, category, imageUrl, startDate, endDate } = req.body;

    const event = await Event.create({
      title,
      description,
      link,
      category,
      imageUrl,
      startDate,
      endDate,
    });

    res.status(201).json(event);
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ message: error.message || 'Server error' });
  }
};
