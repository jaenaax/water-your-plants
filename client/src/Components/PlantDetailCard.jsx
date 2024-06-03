import React from 'react';
import NotifyButton from './NotifyButton';
import './PlantDetailCard.css';
import { deletePlantFromDatabase } from '../../api';



const PlantDetailCard = ({ plant }) => {

  const handleDelete = async () => {
    try {
      console.log(plant._id)
      await deletePlantFromDatabase(plant._id);
      onDelete(plant._id);
    } catch (error) {
      console.error('Error deleting plant:', error);
    }
  };

  return (
    <div className="plant-detail-card">
      <h2>{plant.name}</h2>
      <p>{plant.description}</p>
      <img src={plant.image} alt="plant-img" className="plant-icon" />
      <div className="plant-stats">
        <div className="stat">
          <h3>{plant.soilMoisture}%</h3>
          <p>Humidity</p>
        </div>
        <div className="stat">
          <h3>{plant.temperature}°C</h3>
          <p>Temperature</p>
        </div>
        <button onClick={handleDelete}>Delete</button>
      </div>
      <NotifyButton text="Notify me!" onClick={() => alert('Notification set!')} />
    </div>
  );
};

export default PlantDetailCard;
