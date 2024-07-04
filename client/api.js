import axios from 'axios';

export const getPlants = async () => {
  try {
    const response = await axios.get('http://localhost:5001/api/plants');
    return response.data;
  } catch (error) {
    throw `${error}: error getPlants Controller`;
  }
};

export const addPlantToDatabase = async (plantData) => {
  console.log("SIND WIR HIER?")
  try {
    const response = await axios.post('http://localhost:5001/api/plants', plantData);
    console.log("wir sind hier");
    return response.data;
  } catch (error) {
    console.error("So n shit", error)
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