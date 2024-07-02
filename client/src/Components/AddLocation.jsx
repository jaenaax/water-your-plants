import React, { useState } from 'react';
import './AddLocation.css';
import AddButton from './AddButton';
import NextButton from './NextButton';
import { useNavigate } from 'react-router-dom';

const initialLocations = [
  'livingroom', 'staircase', 'bedroom', 'balcony', 'bathroom', 'kitchen', 'dining room'
];

const AddLocation = () => {
  const [locations, setLocations] = useState(initialLocations);
  const [newLocation, setNewLocation] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [addingLocation, setAddingLocation] = useState(false);
  const navigate = useNavigate();

  const handleAddLocation = () => {
    if (newLocation.trim() !== '' && !locations.includes(newLocation)) {
      setLocations([...locations, newLocation]);
      setNewLocation('');
      setAddingLocation(false);
    }
  };

  const handleLocationClick = (location) => {
    setSelectedLocation(location);
  };

  const handleNextClick = () => {
    if (selectedLocation !== '') {
      navigate('/add-plant', { state: { location: selectedLocation } });
    }
  };

  return (
    <div className="add-location">
      <h1>add plant</h1>
      <h2>choose location</h2>
      <div className="locations-grid">
        {locations.map((location, index) => (
          <button
            key={index}
            className={`location-tile ${selectedLocation === location ? 'selected' : ''}`}
            onClick={() => handleLocationClick(location)}
          >
            {location}
          </button>
        ))}
        {!addingLocation && <AddButton onClick={() => setAddingLocation(true)} />}
     </div>
      {/** {addingLocation && (
        <div className="new-location-input">
          <input
            type="text"
            placeholder="New location"
            value={newLocation}
            onChange={(e) => setNewLocation(e.target.value)}
          />
          <button onClick={handleAddLocation}>Add</button>
        </div>
      )}*/} 
      <div className="next-button-container">
        <NextButton onClick={handleNextClick} />
      </div>
    </div>
  );
};

export default AddLocation;
