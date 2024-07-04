const express = require('express');
const mongoose = require('mongoose');
const plantRouter = require('./routes/plants');
const app = express();
const cors = require("cors");

app.use(cors());

// Verbindung zur MongoDB herstellen
mongoose.connect('mongodb://localhost:27017/plants', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected...'))
.catch(err => console.error('MongoDB connection error:', err));

// Middleware zur Verarbeitung von JSON
app.use(express.json());

// Verwende den Router für Pflanzen
app.use('/api/plants', plantRouter);

// Allgemeine Fehlerbehandlung
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send(`${err}: Something broke!`);
});

const PORT = 5001 || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});