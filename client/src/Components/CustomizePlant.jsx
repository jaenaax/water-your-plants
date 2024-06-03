import React, { useState } from 'react';
import './CustomizePlant.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { addPlantToDatabase } from '../../api';

const CustomizePlant = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [temperature, setTemperature] = useState(22); // Default value
  const [soilMoisture, setSoilMoisture] = useState(60); // Default value
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPlant = location.state?.selectedPlant || {};
  const selectedLocations = location.state?.locations || [];

  const handleAddPlant = async () => {
    if (name.trim() !== '' && selectedLocations.length > 0) {
      const plantData = {
        name,
        description,
        locations: selectedLocations,
        soilMoisture: parseInt(soilMoisture), // Ensure correct naming
        temperature: parseInt(temperature), // Ensure correct naming
        image: '/src/assets/plantsImages/' + selectedPlant.image || 'default-icon.png',
      };

      console.log('Sending plant data:', plantData); // Debugging log

      try {
        await addPlantToDatabase(plantData);
        navigate('/plants-overview');
      } catch (error) {
        console.error('Error adding plant:', error.response?.data || error.message);
      }
    } else {
      console.error('All fields are required.');
    }
  };

  return (
    <div className="customize-plant">
      <h1>add plant</h1>
      <h2>personalize your plant</h2>
      <div className="form-group">
        <label htmlFor="plant-name">name</label>
        <input
          id="plant-name"
          type="text"
          placeholder="enter name of plant"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="plant-description">description</label>
        <textarea
          id="plant-description"
          placeholder="description of plant"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="plant-temperature">temperature (°C)</label>
        <input
          id="plant-temperature"
          type="number"
          placeholder="enter temperature"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="plant-moisture">soil moisture (%)</label>
        <input
          id="plant-moisture"
          type="number"
          placeholder="enter soil moisture"
          value={soilMoisture}
          onChange={(e) => setSoilMoisture(e.target.value)}
        />
      </div>
      <div className="button-group">
        <button className="go-back-button" onClick={() => navigate(-1)}>go back</button>
        <button className="add-plant-button" onClick={handleAddPlant}>add plant</button>
      </div>
    </div>
  );
};

export default CustomizePlant;
