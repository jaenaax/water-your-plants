import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Home';
import PlantsOverview from './PlantsOverview';
import Profile from './Profile';
import SelectPlant from './Components/SelectPlant';
import CustomizePlant from './Components/CustomizePlant';
import ChooseLocation from './Components/ChooseLocation';
import './App.css';

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("../sw");
}


const App = () => {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/plants-overview" element={<PlantsOverview />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/select-plant" element={<SelectPlant />} />
          <Route path="/choose-location" element={<ChooseLocation />} />
          <Route path="/customize-plant" element={<CustomizePlant />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
