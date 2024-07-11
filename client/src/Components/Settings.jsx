import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Settings.css';

const Settings = () => {
  const [settings, setSettings] = useState({});

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/settings');
        setSettings(response.data);
      } catch (error) {
        console.error('Error fetching settings:', error);
      }
    };

    fetchSettings();
  }, []);

  return (
    <div className="settings">
      <h1>Settings</h1>
      <div className="settings-container">
        <div className="settings-options">
          {settings.notifications && <button>Notifications</button>}
          {settings.achievements && <button>My achievements</button>}
          {settings.help && <button>Help</button>}
          {settings.appInfo && <button>App info</button>}
          {settings.logout && <button>Log out</button>}
        </div>
        <div className="settings-profile">
          <div className="profile-picture"></div>
          <h2>Name</h2>
          <button>Edit profile</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
