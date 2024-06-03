const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  locations: { type: [String], required: true },
  soilMoisture: { type: Number, required: true },
  temperature: { type: Number, required: true },
  image: { type: String, required: true }
});

module.exports = mongoose.model('Plant', plantSchema);
