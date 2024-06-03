import React from 'react';
import './PlantSearch.css';

const PlantSearch = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="plant-search">
      <input
        type="text"
        placeholder="Search for a plant..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  );
};

export default PlantSearch;
