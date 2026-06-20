const Booking = require('../models/Booking');
const Event = require('../models/Event');
const User = require('../models/User');

// Get user bookings
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Event, as: 'event' },
        { model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] },
      ],
    });

    res.json({
      message: 'Bookings fetched successfully',
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookings', error: error.message });
  }
};

// Create booking
const createBooking = async (req, res) => {
  try {
    const { eventId, numberOfTickets } = req.body;

    // Get event
    const event = await Event.findByPk(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check available tickets
    if (event.availableTickets < numberOfTickets) {
      return res.status(400).json({ message: 'Not enough tickets available' });
    }

    const totalPrice = event.price * numberOfTickets;

    const booking = await Booking.create({
      userId: req.user.id,
      eventId,
      numberOfTickets,
      totalPrice,
      status: 'Pending',
      paymentStatus: 'Pending',
    });

    res.status(201).json({
      message: 'Booking created successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating booking', error: error.message });
  }
};

// Update booking status
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await booking.update({ status });

    res.json({
      message: 'Booking updated successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating booking', error: error.message });
  }
};

// Cancel booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.userId !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await booking.update({ status: 'Cancelled' });

    // Update available tickets
    const event = await Event.findByPk(booking.eventId);
    await event.increment('availableTickets', { by: booking.numberOfTickets });

    res.json({
      message: 'Booking cancelled successfully',
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error cancelling booking', error: error.message });
  }
};

module.exports = {
  getUserBookings,
  createBooking,
  updateBookingStatus,
  cancelBooking,
};
