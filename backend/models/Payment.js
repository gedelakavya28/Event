const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  bookingId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Bookings',
      key: 'id',
    },
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id',
    },
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    get() {
      const value = this.getDataValue('amount');
      return value ? parseFloat(value) : 0;
    },
  },
  currency: {
    type: DataTypes.STRING,
    defaultValue: 'USD',
  },
  paymentMethod: {
    type: DataTypes.ENUM('Card', 'PayPal', 'Bank Transfer'),
    allowNull: false,
  },
  transactionId: {
    type: DataTypes.STRING,
    unique: true,
  },
  status: {
    type: DataTypes.ENUM('Pending', 'Success', 'Failed', 'Refunded'),
    defaultValue: 'Pending',
  },
}, {
  timestamps: true,
  tableName: 'Payments',
});

module.exports = Payment;
