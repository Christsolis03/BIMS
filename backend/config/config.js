require('dotenv').config();
module.exports = {
  port: Number(process.env.PORT || 3000),
  sessionSecret: process.env.SESSION_SECRET || 'development-only-change-this-secret',
  adminName: process.env.ADMIN_NAME || 'Barangay Administrator',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@bims.local',
  adminPassword: process.env.ADMIN_PASSWORD || 'Admin123!',
  emailMode: process.env.EMAIL_MODE || 'demo'
};
