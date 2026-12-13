const passport = require('passport');
const User = require('../models/user');

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (![name, email, password].every(
      value => typeof value === 'string' && value.trim()
    )) {
      return res.status(400).json({
        message: 'All fields required'
      });
    }

    if (password.length < 8 || password.length > 128) {
      return res.status(400).json({
        message: 'Password must be 8-128 characters'
      });
    }

    const user = new User({
      name: name.trim(),
      email: email.trim().toLowerCase()
    });

    user.setPassword(password);
    await user.save();

    return res.status(200).json({
      token: user.generateJwt()
    });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        message: 'Email already registered'
      });
    }

    console.error('Registration error:', err.message);

    return res.status(500).json({
      message: 'Registration failed'
    });
  }
};

const login = (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() || !password ||
      password.length > 128) {
    return res.status(400).json({
      message: 'Invalid or missing credentials'
    });
  }

  passport.authenticate('local', { session: false },
    (err, user) => {
      if (err) {
        return res.status(500).json({
          message: 'Authentication failed'
        });
      }

      if (!user) {
        return res.status(401).json({
          message: 'Invalid email or password'
        });
      }

      return res.status(200).json({
        token: user.generateJwt()
      });
    }
  )(req, res);
};

module.exports = { register, login };
