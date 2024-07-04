import React, { useState, useEffect } from 'react';
import { getPlants } from '../api';
import PlantGroup from './Components/PlantGroup';
import './Home.css';
import humidityJson from '../../server/MQTT/humidityData.json';

const Home = () => {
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

  const sortedPlants = plants.reduce(
    (acc, plant) => {
      const stationValueRaw = humidityJson[plant.station]?.value || 0;
      const stationValue = Math.max(0, Math.round(stationValueRaw));

      if (stationValue < 20) {
        acc.waterToday.push(plant);
      } else if (stationValue <= 50) {
        acc.waterSoon.push(plant);
      } else {
        acc.justWatered.push(plant);
      }

      return acc;
    },
    { waterToday: [], waterSoon: [], justWatered: [] }
  );

  return (
    <section className="home">
      <h1>Water your plants</h1>
      <div className="water-today">
        <PlantGroup title="Water Today" plants={sortedPlants.waterToday} />
      </div>
      <div className="water-soon">
        <PlantGroup title="Water Soon" plants={sortedPlants.waterSoon} />
      </div>
      <div className="just-watered">
        <PlantGroup title="Just Watered" plants={sortedPlants.justWatered} />
      </div>
    </section>
  );
};

export default Home;