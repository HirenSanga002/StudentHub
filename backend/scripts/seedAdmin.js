// Development setup script: creates the single admin account.
// Usage: npm run seed:admin   (reads ADMIN_EMAIL and ADMIN_PASSWORD from .env)
require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const run = async () => {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';

  if (!process.env.MONGODB_URI || !email || !password) {
    console.error('Set MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD in your .env file first.');
    process.exit(1);
  }
  if (password.length < 8) {
    console.error('ADMIN_PASSWORD must be at least 8 characters.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin ${email} already exists. Nothing to do.`);
  } else {
    const hashed = await bcrypt.hash(password, 10); // 10 salt rounds
    await Admin.create({ email, password: hashed });
    console.log(`Admin ${email} created.`);
  }

  await mongoose.disconnect();
};

run().catch((error) => {
  console.error('Seeding failed:', error.message);
  process.exit(1);
});
