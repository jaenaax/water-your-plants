const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const port = 3001; // Der Port, den Ihre API verwenden wird

const jsonFilePath = path.join(__dirname, 'humidityData.json');

app.get('/api/humidity-data', (req, res) => {
  fs.readFile(jsonFilePath, 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading humidity data:', err);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
    res.json(JSON.parse(data));
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});