import React from 'react';
import PlantCard from './PlantCard';
import './PlantGroup.css';

const PlantGroup = ({ title, plants }) => {
  return (
    <div className="plant-group">
      <h2>{title}</h2>
      <div className="plant-group-list">
        {plants.map(plant => (
          <PlantCard key={plant._id} plant={plant} />
        ))}
      </div>
    </div>
  );
};

export default PlantGroup;
