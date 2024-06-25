const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const plantRouter = require('./routes/plants'); // Importiere den Router für Pflanzen
const mqttSubscribe = require('./MQTT/mqtt_subscribe'); // Stellen Sie sicher, dass das MQTT-Skript ausgeführt wird

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/plants', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Verwende den Router für Pflanzen
app.use('/api/plants', plantRouter);

// Pfad zur JSON-Datei für Feuchtigkeitsdaten
const jsonFilePath = path.join(__dirname, 'humidityData.json');

// API-Endpunkt für Feuchtigkeitsdaten
app.get('/api/humidity-data', (req, res) => {
  fs.readFile(jsonFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading humidity data:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
    res.json(JSON.parse(data));
  });
});

app.listen(5001, () => {
  console.log('Server is running on port 5001');
});