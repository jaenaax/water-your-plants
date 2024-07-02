import React, { useEffect, useState } from 'react';
import PlantDetailCard from './PlantDetailCard';
import { getPlants } from '../../api';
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


  return (
    <div className="plant-detail-list">
      {plants.map(plant => (
        <PlantDetailCard key={plant._id} plant={plant} />
      ))}
    </div>
  );
};

export default PlantDetailList;
