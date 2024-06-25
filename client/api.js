import axios from 'axios';
import fs from 'fs';

export const getHumidityData = async () => {
  try {
    const rawData = fs.readFileSync(jsonFilePath);
    const jsonData = JSON.parse(rawData);
    return Object.keys(jsonData).map(station => ({
      station: station,
      value: jsonData[station].value,
      timestamp: jsonData[station].timestamp,
    }));
  } catch (error) {
    throw error;
  }
};

export const deleteHumidityData = async () => {
  try {
    const initialData = {
      station1: {
        value: 0,
        timestamp: null,
      },
      station2: {
        value: 0,
        timestamp: null,
      },
      station3: {
        value: 0,
        timestamp: null,
      },
    };

    fs.writeFileSync(jsonFilePath, JSON.stringify(initialData, null, 2));
    return true;
  } catch (error) {
    throw error;
  }
};

export const getPlants = async () => {
  try {
    const response = await axios.get('http://localhost:5001/api/plants');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const addPlantToDatabase = async (plantData) => {
  try {
    const response = await axios.post('http://localhost:5001/api/plants', plantData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deletePlantFromDatabase = async (plantId) => {
  try {
    const response = await axios.delete(`http://localhost:5001/api/plants/${plantId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};