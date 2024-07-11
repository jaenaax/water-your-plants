import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/profile');
        setProfiles(response.data);
      } catch (error) {
        console.error('Error fetching profiles:', error);
      }
    };

    fetchProfiles();
  }, []);

  return (
    <div>
      <h1>Profile</h1>
      <p>This is the profile page.</p>
      <div>
        <h2>Name</h2>
      </div>

      <div>
      <button className="settings-button">
      <img src={'/src/assets/profile-icons/icon-settings.png'} alt="Settings Icon" className="icon-settings" /> 
      </button> 
      </div>
      
      <section className="profile">
        <div className="profile-list">
          {profiles.map(profile => (
            <div key={profile._id} className="profile-card">
              <img src={profile.profilePicture} alt={`${profile.name}'s profile`} />
              <h2>{Name}</h2>
              <p>Number of Plants: {profile.plantCount}</p>
              <p>Number of Locations: {profile.locationCount}</p>
              <button className="settings-button">Settings
              <img src={'/src/assets/profile-icons/icon-settings'} alt="Settings Icon" className="icon-settings" /> Settings
              </button>
            </div>

    
          ))}
        </div>
      </section>
    </div>
  );
};

export default Profile;

  