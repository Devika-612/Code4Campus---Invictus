const router = require('express').Router();
const bcrypt = require('bcryptjs');
const User = require('../models/User');

router.get('/create-ieee-admin', async (req, res) => {
  const hashed = await bcrypt.hash('ieee123', 10);
  await User.create({
    username: 'ieeeadmin',
    email: 'ieee@admin.com',
    password: hashed,
    role: 'ieee-admin'
  });
  res.send('IEEE Admin created');
});

module.exports = router;
