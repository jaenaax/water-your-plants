import React, { useEffect, useState } from 'react';
import NotifyButton from './NotifyButton';
import './PlantDetailCard.css';
import { deletePlantFromDatabase } from '../../api';
import { getHumidityData } from '../../api';

const PlantDetailCard = ({ plant, onDelete }) => {
  const [humidity, setHumidity] = useState(null);

  useEffect(() => {
    const fetchHumidityData = async () => {
      try {
        const data = await getHumidityData();
        const plantHumidity = data.find(d => d.station === plant.station);
        setHumidity(plantHumidity ? plantHumidity.value : 'No data');
      } catch (error) {
        console.error('Error fetching humidity data:', error);
      }
    };

    fetchHumidityData();

    const interval = setInterval(fetchHumidityData, 5000); // Fetch data every 5 seconds
    return () => clearInterval(interval); // Clean up interval on component unmount
  }, [plant.station]);

  const handleDelete = async () => {
    try {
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
          <h3>{humidity}%</h3>
          <p>Humidity</p>
        </div>
        <button onClick={handleDelete}>Delete</button>
      </div>
      <NotifyButton text="Notify me!" onClick={() => alert('Notification set!')} />
    </div>
  );
};

export default PlantDetailCard;