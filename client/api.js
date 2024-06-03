import axios from 'axios';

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
