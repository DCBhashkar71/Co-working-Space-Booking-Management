const mongoose = require('mongoose');
const Booking = require('./models/Booking');
require('dotenv').config();

const sampleBookings = [
  {
    bookingId: 'BK001',
    memberId: 'MB101',
    memberName: 'Arjun Sharma',
    spaceName: 'Innovation Hub - Floor 2',
    bookingDate: new Date('2025-04-10'),
    seatPreference: 'Window',
    bookingDuration: 4,
    status: 'Confirmed',
  },
  {
    bookingId: 'BK002',
    memberId: 'MB102',
    memberName: 'Priya Nair',
    spaceName: 'Creative Studio - Floor 1',
    bookingDate: new Date('2025-04-11'),
    seatPreference: 'Corner',
    bookingDuration: 6,
    status: 'Checked-In',
  },
  {
    bookingId: 'BK003',
    memberId: 'MB103',
    memberName: 'Rohit Verma',
    spaceName: 'Executive Lounge - Floor 3',
    bookingDate: new Date('2025-04-12'),
    seatPreference: 'Private Cabin',
    bookingDuration: 3,
    status: 'Pending',
  },
  {
    bookingId: 'BK004',
    memberId: 'MB104',
    memberName: 'Sneha Reddy',
    spaceName: 'Open Desk Zone - Floor 1',
    bookingDate: new Date('2025-04-13'),
    seatPreference: 'Center',
    bookingDuration: 8,
    status: 'Cancelled',
  },
  {
    bookingId: 'BK005',
    memberId: 'MB105',
    memberName: 'Karthik Menon',
    spaceName: 'Innovation Hub - Floor 2',
    bookingDate: new Date('2025-04-14'),
    seatPreference: 'Window',
    bookingDuration: 5,
    status: 'Confirmed',
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');
    await Booking.deleteMany({});
    console.log('🗑️  Cleared existing records');
    await Booking.insertMany(sampleBookings);
    console.log('🌱 Sample data inserted!\n');
    console.table(
      sampleBookings.map((b) => ({
        BookingID: b.bookingId,
        MemberID:  b.memberId,
        Name:      b.memberName,
        Status:    b.status,
        Editable:  !['Checked-In','Cancelled'].includes(b.status) ? '✅ Yes' : '❌ No',
      }))
    );
  } catch (err) {
    console.error('❌ Seeding Error:', err);
  } finally {
    mongoose.connection.close();
  }
}

seedDatabase();