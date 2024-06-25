const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  locations: { type: [String], required: true },
  humidityData: {type: String, required: true},
  image: { type: String, required: true }
});

module.exports = mongoose.model('Plant', plantSchema);