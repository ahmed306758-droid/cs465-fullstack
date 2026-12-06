const mongoose = require('mongoose');
const Trip = require('./app_server/models/travlr');
const fs = require('fs');

const dbURI = 'mongodb+srv://ahmed306758_db_user:C9hc6EQlvW19oxtJ@cluster0.smmjnys.mongodb.net/travlr';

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
