const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    required: true,
    lowercase: true,
    trim: true
  },
  name: {
    type: String,
    required: true
  },
  hash: String,
  salt: String
});

userSchema.methods.setPassword = function(password) {
  this.salt = crypto.randomBytes(16).toString('hex');

  this.hash = crypto.pbkdf2Sync(
    password,
    this.salt,
    210000,
    64,
    'sha512'
  ).toString('hex');
};

userSchema.methods.validPassword = function(password) {
  if (!this.hash || !this.salt) return false;

  const hash = crypto.pbkdf2Sync(
    password,
    this.salt,
    210000,
    64,
    'sha512'
  );

  const stored = Buffer.from(this.hash, 'hex');

  return stored.length === hash.length &&
    crypto.timingSafeEqual(stored, hash);
};

userSchema.methods.generateJwt = function() {
  return jwt.sign({
    _id: this._id.toString(),
    email: this.email,
    name: this.name
  }, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: '1d'
  });
};

module.exports = mongoose.model('User', userSchema);
