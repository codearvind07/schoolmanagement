const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    return res.json({
      message: 'Login successful.',
      user: {
        name: user.name,
        role: user.role,
        schoolName: user.schoolName
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error.', details: error.message });
  }
}

module.exports = {
  login
};
