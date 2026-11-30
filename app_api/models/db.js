const mongoose = require('mongoose');

const dbURI =
  process.env.MONGODB_URI ||
  'mongodb+srv://solenxv:Tacojava22@cluster0.zep9a2a.mongodb.net/Loc8r?retryWrites=true&w=majority';

mongoose.connect(dbURI);

mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', err => {
  console.log('Mongoose connection error: ', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});

require('./locations');
require('./users');

// by 2026810101 장세진