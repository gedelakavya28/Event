const Event = require('../models/Event');
const User = require('../models/User');
const { Op } = require('sequelize');

// Get all events
const getAllEvents = async (req, res) => {
  try {
    const { category, city, search } = req.query;

    let where = {};

    if (category) where.category = category;
    if (city) where.city = city;
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { description: { [Op.like]: `%${search}%` } },
      ];
    }

    const events = await Event.findAll({
      where,
      include: [{ model: User, as: 'organizer', attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });

    res.json({
      message: 'Events fetched successfully',
      count: events.length,
      events,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching events', error: error.message });
  }
};

// Get single event
const getEventById = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id, {
      include: [{ model: User, as: 'organizer', attributes: ['id', 'firstName', 'lastName', 'email'] }],
    });

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json({
      message: 'Event fetched successfully',
      event,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching event', error: error.message });
  }
};

// Create event
const createEvent = async (req, res) => {
  try {
    const { title, description, category, date, time, location, city, totalTickets, price, image } = req.body;

    const event = await Event.create({
      title,
      description,
      category,
      date,
      time,
      location,
      city,
      totalTickets,
      availableTickets: totalTickets,
      price,
      image,
      organizerId: req.user.id,
    });

    res.status(201).json({
      message: 'Event created successfully',
      event,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating event', error: error.message });
  }
};

// Update event
const updateEvent = async (req, res) => {
  try {
    let event = await Event.findByPk(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizerId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }

    await event.update(req.body);

    res.json({
      message: 'Event updated successfully',
      event,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating event', error: error.message });
  }
};

// Delete event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findByPk(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizerId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }

    await event.destroy();

    res.json({
      message: 'Event deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting event', error: error.message });
  }
};

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
};
