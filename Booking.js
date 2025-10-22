const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  destination: String,
  date: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // ✅ Add this
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
