const Payment = require('../models/Payment');
const Booking = require('../models/Booking');
const Event = require('../models/Event');
const User = require('../models/User');

// Generate transaction ID
const generateTransactionId = () => {
  return 'TXN_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

// Process payment
const processPayment = async (req, res) => {
  try {
    const { bookingId, paymentMethod, cardDetails } = req.body;

    const booking = await Booking.findByPk(bookingId);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Generate transaction ID
    const transactionId = generateTransactionId();

    // Create payment record
    const payment = await Payment.create({
      bookingId,
      userId: req.user.id,
      amount: booking.totalPrice,
      paymentMethod,
      transactionId,
      status: 'Success',
    });

    // Update booking
    await booking.update({
      paymentStatus: 'Completed',
      status: 'Confirmed',
      transactionId,
    });

    // Update event available tickets
    const event = await Event.findByPk(booking.eventId);
    await event.decrement('availableTickets', { by: booking.numberOfTickets });

    res.json({
      message: 'Payment processed successfully',
      payment,
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error processing payment', error: error.message });
  }
};

// Get payment history
const getPaymentHistory = async (req, res) => {
  try {
    const payments = await Payment.findAll({
      where: { userId: req.user.id },
      include: [
        { model: Booking, as: 'booking' },
        { model: User, as: 'user', attributes: ['id', 'firstName', 'lastName', 'email'] },
      ],
    });

    res.json({
      message: 'Payment history fetched successfully',
      count: payments.length,
      payments,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching payment history', error: error.message });
  }
};

module.exports = {
  processPayment,
  getPaymentHistory,
};
