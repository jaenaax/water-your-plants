var express = require('express'),
    router = express.Router();

const Plant = require('../models/Plant');


// GET /api/plants - Alle Pflanzen abrufen
router.get('/', async (req, res) => {
  try {
    const plants = await Plant.find();
    res.json(plants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/plants - Neue Pflanze hinzufügen
router.post('/', async (req, res) => {
  console.log("backend")
    const { name, description, locations, station, image } = req.body;
  
    if (!name || !locations || !station || !image) {
        console.log("name", name, location, station, image)
        console.log("ReqBody:", req.body);
       res.status(400).json({ message: 'All fields are required'});
       return
    } 
    
    const newPlant = new Plant({
      name,
      description,
      locations,
      station,
      image,
    });
  
    
    try {
      await newPlant.save();
      console.log(newPlant)
      res.status(201).json(newPlant);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

// DELETE /api/plants/:id - Pflanze löschen
router.delete('/:id', async (req, res) => {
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

module.exports = router;