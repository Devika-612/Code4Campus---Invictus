const Event = require('../models/Events');

exports.getEvents = async (req, res) => {
  try {
    const ev = await Event.find();
    res.json(ev);
  } catch {
    res.status(500).json({ message: 'Error fetching events' });
  }
};

exports.createEvent = async (req, res) => {
  const { category } = req.body;
  if (category.toLowerCase() === 'ieee' && req.user.role !== 'ieee-admin') {
    return res.status(403).json({ message: 'Only IEEE Admin can add IEEE events' });
  }

  try {
    const ev = new Event(req.body);
    await ev.save();
    res.status(201).json({ message: 'Event created successfully', event: ev });
  } catch {
    res.status(500).json({ message: 'Failed to create event' });
  }
};

exports.updateEvent = async (req, res) => {
  try {
    const ev = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ message: 'Event updated', event: ev });
  } catch {
    res.status(500).json({ message: 'Update failed' });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: 'Event deleted' });
  } catch {
    res.status(500).json({ message: 'Delete failed' });
  }
};
