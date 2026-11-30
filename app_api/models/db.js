const mongoose = require('mongoose');

const dbURI = 'mongodb://localhost:27017/Loc8r';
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