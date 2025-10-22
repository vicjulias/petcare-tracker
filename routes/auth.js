const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/user');

// register form
router.get('/register', (req, res) => {
  res.render('auth/register');
});

// register logic
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, password: hash });
    req.session.userId = user._id;
    res.redirect('/pets');
  } catch (err) {
    res.send('Error creating user: ' + err.message);
  }
});

// login form
router.get('/login', (req, res) => {
  res.render('auth/login');
});

// login logic
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user) return res.send('Invalid username or password');
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.send('Invalid username or password');

    req.session.userId = user._id;
    res.redirect('/pets');
  } catch (err) {
    res.send('Error logging in: ' + err.message);
  }
});

// logout
router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

module.exports = router;