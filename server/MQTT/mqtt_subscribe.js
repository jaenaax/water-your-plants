const fs = require('fs');
const path = require('path');
const mqtt = require('mqtt');

// Pfad zur JSON-Datei
const jsonFilePath = path.join(__dirname, 'humidityData.json');

// Dummy-Daten für initialen Start der JSON-Datei
const initialData = {
  station1: {
    value: 53,
    timestamp: null,
  },
  station2: {
    value: 10,
    timestamp: null,
  },
  station3: {
    value: 87,
    timestamp: null,
  }
};

// Falls die Datei nicht existiert, wird sie mit den initialen Daten erstellt
if (!fs.existsSync(jsonFilePath)) {
  fs.writeFileSync(jsonFilePath, JSON.stringify(initialData, null, 2));
}

const options = {
  host: '0c06c5714f6b4f1b8bbf6f20de94526c.s1.eu.hivemq.cloud',
  port: 8883,
  protocol: 'mqtts',
  username: 'wateryourplants',
  password: 'WaterYourPlants5'
};

// Verbindung zum MQTT-Broker herstellen
const client = mqtt.connect(options);

client.on('connect', function () {
  console.log('Connected to MQTT broker');
  client.subscribe('station1/humidity');
  client.subscribe('station2/humidity');
  client.subscribe('station3/humidity');
});

client.on('error', function (error) {
  console.error('MQTT Error:', error);
});

client.on('message', async function (topic, message) {
  const value = parseFloat(message.toString());
  const station = topic.split('/')[0];

  if (isNaN(value)) {
    console.error('Invalid value:', message.toString());
    return;
  }

  // Daten aktualisieren
  try {
    const rawData = fs.readFileSync(jsonFilePath, 'utf8');
    const jsonData = JSON.parse(rawData);

    if (jsonData.hasOwnProperty(station)) {
      jsonData[station] = {
        value: value,
        timestamp: new Date().toISOString(),
      };

      const jsonString = JSON.stringify(jsonData, null, 2);
      fs.writeFileSync(jsonFilePath, jsonString);
      console.log('Humidity data updated:', jsonData);
    } else {
      console.error('Unknown station:', station);
    }
  } catch (error) {
    console.error('Error updating humidity data:', error);
  }
});