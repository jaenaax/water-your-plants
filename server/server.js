const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const plantRouter = require('./routes/plants');
const app = express();
const cors = require('cors');

// Middleware-Konfiguration
app.use(cors()); // Ermöglicht CORS-Anfragen
app.use(express.json()); // Ermöglicht das Parsen von JSON-Daten in Anfragen

// Verbindung zur MongoDB herstellen
mongoose.connect('mongodb://localhost:27017/plants', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected...'))
.catch(err => console.error('MongoDB connection error:', err));

// Verwende den Router für Pflanzen
app.use('/api/plants', plantRouter);

// Endpunkt für Feuchtigkeitsdaten
app.get('/humidity-data', (req, res) => {
  const jsonFilePath = path.join(__dirname, 'humidityData.json');
  console.log('Request received for /humidity-data'); // Debug-Ausgabe
  console.log('JSON File Path:', jsonFilePath); // Debug-Ausgabe

  fs.readFile(jsonFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading JSON file:', err); // Debug-Ausgabe
      res.status(500).send('Error reading humidity data');
      return;
    }
    console.log('JSON data read successfully'); // Debug-Ausgabe
    res.json(JSON.parse(data));
  });
});

// Allgemeine Fehlerbehandlung
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send(`${err}: Something broke!`);
});

// Server starten
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
