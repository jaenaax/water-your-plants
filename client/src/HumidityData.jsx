import React, { useEffect, useState } from 'react';

const apiUrl = 'http://localhost:3000/humidity-data';

const HumidityData = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(apiUrl);
        if (response.ok) {
          const result = await response.json();
          setData(result);
        } else {
          console.error('Fehler beim Abrufen der Daten:', response.statusText);
          setData(getDummyData());
        }
      } catch (error) {
        console.error('Fehler beim Abrufen der Daten:', error);
        setData(getDummyData());
      }
    }

    fetchData();
    const intervalId = setInterval(fetchData, 5 * 60 * 1000); // Alle 5 Minuten aktualisieren

    return () => clearInterval(intervalId); // Aufräumen beim Unmounten
  }, []);

  function getDummyData() {
    return {
      station1: {
        value: 53.00,
        timestamp: new Date().toISOString(),
      },
      station2: {
        value: 45.00,
        timestamp: new Date().toISOString(),
      },
      station3: {
        value: 60.00,
        timestamp: new Date().toISOString(),
      }
    };
  }

  if (error) {
    return <div>Error loading data.</div>;
  }

  return (
    <div>
      <h1>Feuchtigkeitsdaten</h1>
      <div>
        <h2>Station 1</h2>
        <p>{data ? data.station1.value : 'Lade...'}</p>
      </div>
      <div>
        <h2>Station 2</h2>
        <p>{data ? data.station2.value : 'Lade...'}</p>
      </div>
      <div>
        <h2>Station 3</h2>
        <p>{data ? data.station3.value : 'Lade...'}</p>
      </div>
    </div>
  );
};

export default HumidityData;
