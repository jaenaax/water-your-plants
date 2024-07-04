import React, { useEffect, useState } from 'react';
import './PlantCard.css';
import humidityJson from '../../../server/MQTT/humidityData.json'

const PlantCard = ({ plant }) => {

  const stationValueRaw = humidityJson[plant.station]?.value || 0;
  const stationValue = Math.max(0, Math.round(stationValueRaw));  
  
  return (
    <div className="plant-card">
      <div className="plant-card-content">
        <img src={plant.image} alt={"missing img"} className="plant-icon" />
        <div className="plant-info">
          <h3>{plant.name}</h3>
          <p>{stationValue} %</p>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
