const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Plant = require('./models/Plant'); 

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/plants', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.get('/api/plants', async (req, res) => {
  try {
    const plants = await Plant.find();
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/plants', async (req, res) => {
  const { name, description, locations, soilMoisture, temperature, image } = req.body;

  if (!name || !locations || soilMoisture === undefined || temperature === undefined || !image) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const newPlant = new Plant({
    name,
    description,
    locations,
    soilMoisture,
    temperature,
    image,
  });

  try {
    await newPlant.save();
    res.status(201).json(newPlant);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE-Route zum Löschen einer Pflanze
app.delete('/api/plants/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deletedPlant = await Plant.findByIdAndDelete(id);
    if (!deletedPlant) {
      return res.status(404).json({ message: 'Plant not found' });
    }
    res.status(200).json({ message: 'Plant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(5001, () => {
  console.log('Server is running on port 5001');
});
