const express = require('express');
const Booking = require('../models/Booking');
const router = express.Router();

// ➕ Add Booking
router.post('/', async (req, res) => {
  try {
    const { name, email, destination, date, userId } = req.body;
    const booking = new Booking({ name, email, destination, date, userId });
    await booking.save();
    res.status(201).json({ message: "Booking successful", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// 📦 Get All Bookings (optional)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// 👤 Get Bookings by User ID  ✅ (Add this below)
router.get('/user/:id', async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.id }).sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
