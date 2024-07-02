const express = require('express');
const mongoose = require('mongoose');
const plantRouter = require('./routes/plants');


const app = express();


mongoose.connect('mongodb://localhost:27017/plants', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Verwende den Router für Pflanzen
app.use('/api/plants', plantRouter);