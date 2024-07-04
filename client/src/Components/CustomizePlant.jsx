import React, {useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { addPlantToDatabase} from '../../api';
import './CustomizePlant.css';

const CustomizePlant = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [station, setStation] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPlant = location.state?.selectedPlant || {};
  const selectedLocations = location.state?.locations || [];


  const handleAddPlant = async () => {
    if (name.trim() !== '' && selectedLocations.length > 0 && selectedPlant.image) {
      const plantData = {
        name,
        description,
        locations: selectedLocations,
        station,
        image: `/src/assets/plantsImages/${selectedPlant.image || 'default-icon.png'}`,
      };
      console.log("HALLOOOOOO", plantData);
      try {
        
        const response = await addPlantToDatabase(plantData);
        console.log("hier")
        console.log(response)
        navigate('/plants-overview');
      } catch (error) {
        console.error('Error adding plant:', error.response?.data || error.message);
      }
    } else {
      console.error('All fields are required.', name, description, selectedLocations, station, selectedPlant.image);
      console.log('Name:', name);
      console.log('Selected Locations:', selectedLocations);
      console.log('Selected Station:', station);
      console.log('Selected Plant Image:', selectedPlant.image);
    }
  };

  return (
    <div className="customize-plant">
      <h1>Add Plant</h1>
      <h2>Personalize your plant</h2>
      <div className="form-group">
        <label htmlFor="plant-name">Name</label>
        <input
          id="plant-name"
          type="text"
          placeholder="Enter name of plant"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="plant-description">Description</label>
        <textarea
          id="plant-description"
          placeholder="Description of plant"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="humidity-station">Select Humidity Station</label>
        <select
          id="humidity-station"
          value={station}
          onChange={(e) => setStation(e.target.value)}
        >
          <option value="">Select Station</option>
          <option value="station1">Station 1</option>
          <option value="station2">Station 2</option> 
          <option value="station3">Station 3</option>         
          </select>
      </div>
      <div className="button-group">
        <button className="go-back-button" onClick={() => navigate(-1)}>Go Back</button>
        <button className="add-plant-button" onClick={handleAddPlant}>Add Plant</button>
      </div>
    </div>
  );
};

export default CustomizePlant;