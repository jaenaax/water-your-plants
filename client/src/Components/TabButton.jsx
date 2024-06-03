import React from 'react';
import './TabButton.css';

const TabButton = ({ isActive, onClick, iconClass, label }) => {
  return (
    <button 
      className={`tab-button ${isActive ? 'active' : ''}`} 
      onClick={onClick}
    >
      <span className={`icon ${iconClass}`}></span>
      <span className="tab-label">{label}</span>
    </button>
  );
};

export default TabButton;
