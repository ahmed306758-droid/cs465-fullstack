require('dotenv').config();
const mongoose = require('mongoose');
const Trip = require('./app_api/models/travlr');
const fs = require('fs');

const dbURI = process.env.DB_URI;
if (!dbURI) {
  throw new Error('DB_URI is missing');
}

mongoose.connect(dbURI)
  .then(() => {
    console.log('Connected to MongoDB Atlas');
    return seedDB();
  })
  .then(() => {
    console.log('Database seeded successfully');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error(err);
    mongoose.connection.close();
  });

async function seedDB() {
  await Trip.deleteMany({});
  const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));
  await Trip.insertMany(trips);
  console.log(`Inserted ${trips.length} trips`);
}
