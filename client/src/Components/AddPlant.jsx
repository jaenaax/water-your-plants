import React, { useState } from 'react';
import './AddPlant.css';
import { useNavigate, useLocation } from 'react-router-dom';
import { addPlantToDatabase } from '../../api'; // Stellen Sie sicher, dass der Pfad korrekt ist

const AddPlant = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const selectedLocations = location.state?.locations || [];

  const handleAddPlant = async () => {
    if (name.trim() !== '') {
      const plantData = {
        name,
        description,
        locations: selectedLocations,
      };

      try {
        await addPlantToDatabase(plantData); // API-Aufruf zum Hinzufügen der Pflanze zur Datenbank
        navigate('/plants-overview'); // Zurück zur Übersicht navigieren
      } catch (error) {
        console.error('Error adding plant:', error);
      }
    } else {
      console.error('Plant name is required');
    }
  };

  return (
    <div className="add-plant">
      <h1>add plant</h1>
      <h2>personalize your plant</h2>
      <div className="form-group">
        <label htmlFor="plant-name">name</label>
        <input
          id="plant-name"
          type="text"
          placeholder="enter name of plant"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="form-group">
        <label htmlFor="plant-description">description</label>
        <textarea
          id="plant-description"
          placeholder="description of plant"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className="button-group">
        <button className="go-back-button" onClick={() => navigate(-1)}>go back</button>
        <button className="add-plant-button" onClick={handleAddPlant}>add plant</button>
      </div>
    </div>
  );
};

export default AddPlant;
