import React from 'react';
import PlantCard from './PlantCard';
import './PlantList.css';

const PlantList = ({ plants }) => {
  return (
    <div className="plant-list">
      {plants.map(plant => (
        <PlantCard 
          key={plant._id}  
          plantName={plant.name}
          plantIcon={plant.icon}
          waterIcons={plant.waterIcons}
        />
      ))}
    </div>
  );
};

export default PlantList;
