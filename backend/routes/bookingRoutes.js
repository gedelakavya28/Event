const express = require('express');
const {
  getUserBookings,
  createBooking,
  updateBookingStatus,
  cancelBooking,
} = require('../controllers/bookingController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.get('/', authMiddleware, getUserBookings);
router.post('/', authMiddleware, createBooking);
router.put('/:id', authMiddleware, updateBookingStatus);
router.delete('/:id', authMiddleware, cancelBooking);

module.exports = router;
