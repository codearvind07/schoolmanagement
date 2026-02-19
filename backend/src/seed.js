require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');

async function seed() {
  await connectDB();

  const email = 'admin@demo-school.com';
  const exists = await User.findOne({ email });

  if (exists) {
    console.log('Demo admin already exists.');
    process.exit(0);
  }

  const hashed = await bcrypt.hash('Admin@123', 10);
  await User.create({
    name: 'System Admin',
    email,
    password: hashed,
    role: 'admin',
    schoolName: 'Demo School'
  });

  console.log('Seeded demo admin user.');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seeding failed:', error.message);
  process.exit(1);
});
