import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { addPlantToDatabase, getHumidityData, deleteHumidityData } from '../../api';
import './CustomizePlant.css';

const CustomizePlant = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [humidityData, setHumidityData] = useState([]);
  const [selectedStation, setSelectedStation] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const selectedPlant = location.state?.selectedPlant || {};
  const selectedLocations = location.state?.locations || [];

  useEffect(() => {
    const fetchHumidityData = async () => {
      try {
        const data = await getHumidityData();
        setHumidityData(data);
      } catch (error) {
        console.error('Error fetching humidity data:', error);
      }
    };

    fetchHumidityData();
  }, []);

  const handleAddPlant = async () => {
    if (name.trim() !== '' && selectedLocations.length > 0 && selectedStation !== '' && selectedPlant.image) {
      const plantData = {
        name,
        description,
        locations: selectedLocations,
        station: selectedStation,
        image: `/src/assets/plantsImages/${selectedPlant.image || 'default-icon.png'}`,
        humidity: humidityData[selectedStation]?.value || 0,
        timestamp: humidityData[selectedStation]?.timestamp || null,
      };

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

  const handleDeleteHumidityData = async () => {
    try {
      await deleteHumidityData();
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
      setHumidityData(Object.keys(initialData).map(station => ({
        station: station,
        value: initialData[station].value,
        timestamp: initialData[station].timestamp,
      })));
      console.log('Humidity data deleted successfully');
    } catch (error) {
      console.error('Error deleting humidity data:', error.response?.data || error.message);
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
          value={selectedStation}
          onChange={(e) => setSelectedStation(e.target.value)}
        >
          <option value="">Select Station</option>
          {humidityData.map((data, index) => (
            <option key={index} value={data.station}>{`Station ${data.station.replace('station', '')}`}</option>
          ))}
        </select>
      </div>
      <div className="button-group">
        <button className="go-back-button" onClick={() => navigate(-1)}>Go Back</button>
        <button className="add-plant-button" onClick={handleAddPlant}>Add Plant</button>
        <button className="delete-humidity-data-button" onClick={handleDeleteHumidityData}>Delete Humidity Data</button>
      </div>
    </div>
  );
};

export default CustomizePlant;