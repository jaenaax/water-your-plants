import React, { useState, useEffect } from 'react';
import { getPlants } from '../api';
import PlantGroup from './Components/PlantGroup';
import './Home.css';

const Home = () => {
  const [plants, setPlants] = useState([]);
  const [waterToday, setWaterToday] = useState([]);
  const [waterSoon, setWaterSoon] = useState([]);
  const [justWatered, setJustWatered] = useState([]);

  useEffect(() => {
    const fetchPlants = async () => {
      try {
        const plantsData = await getPlants();
        setPlants(plantsData);
        groupPlants(plantsData);
      } catch (error) {
        console.error('Error fetching plants:', error);
      }
    };

    fetchPlants();
  }, []);

  const groupPlants = (plants) => {
    const today = [];
    const soon = [];
    const justWatered = [];

    plants.forEach(plant => {
      if (plant.moisture < 30) {
        today.push(plant);
      } else if (plant.moisture < 60) {
        soon.push(plant);
      } else {
        justWatered.push(plant);
      }
    });

    setWaterToday(today);
    setWaterSoon(soon);
    setJustWatered(justWatered);
  };


    return (
      <section className="home">
        <h1>Water your plants</h1>
        <div class="water today">
          <PlantGroup title="Water Today" plants={waterToday} /></div>
        <div class="water soon">
          <PlantGroup title="Water Soon" plants={waterSoon} /></div>
       <div class="just watered">
          <PlantGroup title="Just Watered" plants={justWatered} /> </div>
          </section> 
    );
  

  /* return (
    <div className="home">
      <h1>Water your plants</h1>
      <PlantGroup title="Water Today" plants={waterToday} />
      <PlantGroup title="Water Soon" plants={waterSoon} />
      <PlantGroup title="Just Watered" plants={justWatered} />
    </div>
  ); */
};

export default Home;
