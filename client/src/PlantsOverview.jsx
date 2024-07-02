import React, { useState, useEffect } from 'react';
//import Tabs from './Components/Tabs';
import PlantDetailList from './Components/PlantDetailList';
import AddButton from './Components/AddButton';
import { getPlants } from '../api';
import { useNavigate } from 'react-router-dom';
import './PlantsOverview.css';

const PlantsOverview = () => {
  const [activeTabs, setActiveTabs] = useState([]);
  const [plants, setPlants] = useState([]);
  const navigate = useNavigate();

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

  useEffect(() => {
    if (activeTabs.length === 0) {
      setPlants(plants);
    } else {
      
    }
  }, [activeTabs, plants]);

  const handleAddPlantClick = () => {
    navigate('/select-plant');
  };

  return (
    <div className="plants-overview">
      <h1>your plants</h1>
     {/* <Tabs activeTabs={activeTabs} setActiveTabs={setActiveTabs} /> */}
      <PlantDetailList plants={plants} />
      <AddButton onClick={handleAddPlantClick} />
    </div>
  );
};

export default PlantsOverview;
