import React from 'react';
import './PlantCard.css';
import drop from '../assets/icons/drop.png'

const PlantCard = ({ plant }) => {
  return (
    <div className="plant-card">
      <div className="plant-card-content">
        <img src={plant.image} alt={plant.name} className="plant-icon" />
        <div className="plant-info">
          <h3>{plant.nickname}</h3>
        </div>
      </div>
      <div className="plant-water-level">
        <img src={drop} className="water-drop"/>
        <img src={drop} className="water-drop"/>
        <img src={drop} className="water-drop"/>
      </div>
    </div>
  );
};

export default PlantCard;
