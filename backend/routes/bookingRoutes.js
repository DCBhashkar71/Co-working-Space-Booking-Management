const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// ─────────────────────────────────────────────────────────────
// @route   POST /api/booking/search
// @desc    Search booking by Booking ID + Member ID
// ─────────────────────────────────────────────────────────────
router.post('/search', async (req, res, next) => {
  try {
    const { bookingId, memberId } = req.body;

    // Server-side validation
    if (!bookingId || !memberId) {
      throw new Error('Both Booking ID and Member ID are required.');
    }

    if (bookingId.trim().length < 3) {
      throw new Error('Booking ID must be at least 3 characters.');
    }

    if (memberId.trim().length < 3) {
      throw new Error('Member ID must be at least 3 characters.');
    }

    const booking = await Booking.findOne({
      bookingId: bookingId.toUpperCase().trim(),
      memberId: memberId.toUpperCase().trim(),
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message:
          'No booking record found for the provided Booking ID and Member ID.',
      });
    }

    res.status(200).json({ success: true, data: booking });
  } catch (err) {
    next(err);
  }
});

// ─────────────────────────────────────────────────────────────
// @route   PUT /api/booking/update/:bookingId
// @desc    Update seatPreference and bookingDuration
// ─────────────────────────────────────────────────────────────
router.put('/update/:bookingId', async (req, res, next) => {
  try {
    const { bookingId } = req.params;
    const { memberId, seatPreference, bookingDuration } = req.body;

    // Server-side validation
    if (!memberId) {
      throw new Error('Member ID is required for authorization.');
    }

    const booking = await Booking.findOne({
      bookingId: bookingId.toUpperCase(),
      memberId: memberId.toUpperCase(),
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking record not found.',
      });
    }

    // ── Business Rule: Block Checked-In bookings ──
    if (booking.status === 'Checked-In') {
      return res.status(403).json({
        success: false,
        message:
          'Update not permitted. This booking is already Checked-In and cannot be modified.',
      });
    }

    // ── Business Rule: Block Cancelled bookings ──
    if (booking.status === 'Cancelled') {
      return res.status(403).json({
        success: false,
        message:
          'Update not permitted. This booking has been Cancelled.',
      });
    }

    // Validate seatPreference
    const validSeats = ['Window', 'Corner', 'Center', 'Private Cabin'];
    if (seatPreference && !validSeats.includes(seatPreference)) {
      throw new Error('Invalid seat preference value.');
    }

    // Validate bookingDuration
    const dur = Number(bookingDuration);
    if (bookingDuration && (isNaN(dur) || dur < 1 || dur > 12)) {
      throw new Error('Booking duration must be between 1 and 12 hours.');
    }

    // Apply permitted updates
    if (seatPreference) booking.seatPreference = seatPreference;
    if (bookingDuration) booking.bookingDuration = dur;

    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully!',
      data: booking,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;