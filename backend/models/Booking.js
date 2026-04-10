const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: [true, 'Booking ID is required'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    memberId: {
      type: String,
      required: [true, 'Member ID is required'],
      uppercase: true,
      trim: true,
    },
    memberName: {
      type: String,
      required: [true, 'Member Name is required'],
      trim: true,
    },
    spaceName: {
      type: String,
      required: [true, 'Space Name is required'],
      trim: true,
    },
    bookingDate: {
      type: Date,
      required: [true, 'Booking Date is required'],
    },
    seatPreference: {
      type: String,
      enum: ['Window', 'Corner', 'Center', 'Private Cabin'],
      required: [true, 'Seat Preference is required'],
    },
    bookingDuration: {
      type: Number,
      required: [true, 'Booking Duration is required'],
      min: [1, 'Minimum duration is 1 hour'],
      max: [12, 'Maximum duration is 12 hours'],
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Checked-In', 'Cancelled'],
      default: 'Pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);