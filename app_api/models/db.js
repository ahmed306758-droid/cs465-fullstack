const mongoose = require('mongoose');

const dbURI = process.env.DB_URI;

if (!dbURI) {
  console.error('MongoDB connection string is missing. Check your .env file.');
  process.exit(1);
}

mongoose.connection.on('connected', () => {
  console.log('Mongoose connected to MongoDB Atlas!');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB connection error:', err.message);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected.');
});

const connect = async () => {
  try {
    await mongoose.connect(dbURI);
  } catch (err) {
    console.error('Unable to connect to MongoDB Atlas:', err.message);
    process.exit(1);
  }
};

connect();

// Load the schema
require('./travlr');

const gracefulShutdown = async (msg) => {
  try {
    await mongoose.connection.close();
    console.log(`MongoDB disconnected through ${msg}`);
  } catch (err) {
    console.error('Error closing MongoDB connection:', err.message);
  }
};

process.once('SIGINT', async () => {
  await gracefulShutdown('app termination');
  process.exit(0);
});

process.once('SIGTERM', async () => {
  await gracefulShutdown('app shutdown');
  process.exit(0);
});