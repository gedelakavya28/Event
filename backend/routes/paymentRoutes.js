const express = require('express');
const {
  processPayment,
  getPaymentHistory,
} = require('../controllers/paymentController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/process', authMiddleware, processPayment);
router.get('/history', authMiddleware, getPaymentHistory);

module.exports = router;
