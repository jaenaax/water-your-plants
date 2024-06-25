const mongoose = require('mongoose');

const humiditySchema = new mongoose.Schema({
  value: String,
  timestamp: { type: Date, default: Date.now },
  station: String
});

module.exports = mongoose.model('Humidity', humiditySchema);