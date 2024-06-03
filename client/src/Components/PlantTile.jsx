import React from 'react';
import './PlantTile.css';

const PlantTile = ({ plant, onClick }) => {
  return (
    <div className="plant-tile" onClick={onClick}>
      {plant.image ? (
        <img src={plant.image} alt={plant.type || plant.art} />
      ) : (
        <div className="no-image">No Image</div>
      )}
      <h3>{plant.type || plant.art}</h3>
    </div>
  );
};

export default PlantTile;
