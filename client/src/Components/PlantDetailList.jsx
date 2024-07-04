import React, { useEffect, useState } from 'react';
import PlantDetailCard from './PlantDetailCard';
import { getPlants, deletePlantFromDatabase } from '../../api';
import './PlantDetailList.css';

const PlantDetailList = () => {
  const [plants, setPlants] = useState([]);

  useEffect(() => {
    const fetchPlants = async () => {
      try {
        const plantsData = await getPlants();
        setPlants(plantsData);
      } catch (error) {
        console.error('Error fetching plants:', error);
      }
    };

    fetchPlants();
  }, []);

  const handleDelete = async (plantId) => {
    try {
      await deletePlantFromDatabase(plantId);
      setPlants(plants.filter(plant => plant._id !== plantId));
    } catch (error) {
      console.error('Error deleting plant:', error);
    }
  };


  return (
    <div className="plant-detail-list">
      {plants.map(plant => (
        <PlantDetailCard key={plant._id} plant={plant} onDelete={handleDelete}/>
      ))}
    </div>
  );
};

export default PlantDetailList;
