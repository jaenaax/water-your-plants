import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import plantsData from '../plants.json';
import './SelectPlant.css';
import GoBackButton from './GoBackButton';
import PlantImg from '../assets/plantsImages/agave.jpeg'

const SelectPlant = () => {
  const [selectedPlant, setSelectedPlant] = useState(null);
  const navigate = useNavigate();

  const handlePlantClick = (plant) => {
    setSelectedPlant(plant);
  };

  const handleNextClick = () => {
    if (selectedPlant) {
      navigate('/choose-location', { state: { selectedPlant } });
    }
  };

  return (
    <div className="select-plant-page">
      <GoBackButton onClick={() => navigate(-1)} />
      <h1>add plant</h1>
      <h2>choose your plant</h2>
      <div className="plants-container">
        {plantsData.map((plant) => (
          <div
            key={plant.id}
            className={`plant-tile ${selectedPlant === plant ? 'selected' : ''}`}
            onClick={() => handlePlantClick(plant)}
          >
            <img src={'/src/assets/plantsImages/' + plant.image || PlantImg} alt={plant.type} className='plant-image'/>
            <span>{plant.nickname || plant.type}</span>
          </div>
        ))}
      </div>
      <button className="next-button" onClick={handleNextClick} disabled={!selectedPlant}>
        next →
      </button>
    </div>
  );
};

export default SelectPlant;
