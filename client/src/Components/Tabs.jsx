import React from 'react';
import TabButton from './TabButton';
import './Tabs.css';
import tabData from '../tabData.js';
import { sortTabs } from '../Utils/tabUtils.js';

const Tabs = ({ activeTabs, setActiveTabs }) => {
  const handleTabClick = (tab) => {
    setActiveTabs((prevActiveTabs) => {
      if (prevActiveTabs.includes(tab)) {
        // Entferne das Tab, wenn es bereits aktiv ist
        return prevActiveTabs.filter((activeTab) => activeTab !== tab);
      } else {
        // Füge das Tab hinzu, wenn es nicht aktiv ist
        return [...prevActiveTabs, tab];
      }
    });
  };

  const sortedTabs = sortTabs(tabData, activeTabs);

  return (
    <div className="tabs-container">
      {sortedTabs.map((tab) => (
        <TabButton 
          key={tab.id}
          isActive={activeTabs.includes(tab.id)}
          onClick={() => handleTabClick(tab.id)}
          iconClass={tab.iconClass}
          label={tab.label}
        />
      ))}
    </div>
  );
};

export default Tabs;
