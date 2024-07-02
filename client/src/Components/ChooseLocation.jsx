import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import GoBackButton from './GoBackButton';
import AddButton from './AddButton';
import './ChooseLocation.css';

const defaultLocations = ['livingroom', 'balcony', 'kitchen', 'staircase', 'bathroom', 'bedroom', 'dining room'];

const ChooseLocation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [locations, setLocations] = useState(defaultLocations);
  const [newLocation, setNewLocation] = useState('');
  const [selectedLocations, setSelectedLocations] = useState([]);

  const { selectedPlant } = location.state;

  const handleAddLocation = () => {
    if (newLocation && !locations.includes(newLocation)) {
      setLocations([...locations, newLocation]);
      setNewLocation('');
    }
  };

  const handleLocationClick = (loc) => {
    setSelectedLocations((prevSelected) =>
      prevSelected.includes(loc) ? prevSelected.filter((l) => l !== loc) : [...prevSelected, loc]
    );
  };

  const handleNextClick = () => {
    if (selectedLocations.length > 0) {
      navigate('/customize-plant', { state: { selectedPlant, locations: selectedLocations } });
    }
  };

  return (
    <div className="choose-location-page">
      <GoBackButton onClick={() => navigate(-1)} />
      <h1>add plant</h1>
      <h2>choose location</h2>
      <div className="locations-container">
        {locations.map((loc) => (
          <div
            key={loc}
            className={`location-tile ${selectedLocations.includes(loc) ? 'selected' : ''}`}
            onClick={() => handleLocationClick(loc)}
          >
            <span>{loc}</span>
          </div>
        ))}
        {/**<AddButton onClick={handleAddLocation} />*/}
      </div>
      {/** <input
        type="text"
        value={newLocation}
        onChange={(e) => setNewLocation(e.target.value)}
        placeholder="New location"
      />*/}
      
      <button className="next-button" onClick={handleNextClick} disabled={selectedLocations.length === 0}>
        next
      </button>
    </div>
  );
};

export default ChooseLocation;
