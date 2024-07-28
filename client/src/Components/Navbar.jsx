import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.pathname);

  useEffect(() => {
    setActiveTab(location.pathname);
  }, [location.pathname]);

  return (
    <div>
      <nav className="navbar desktop">
        <ul className="navbar-list">
          <li className="navbar-item">
            <Link 
              to="/home" 
              className={activeTab === '/home' ? 'active' : ''}
              onClick={() => setActiveTab('/home')}
            >
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/plants-overview" 
              className={activeTab === '/plants-overview' ? 'active' : ''}
              onClick={() => setActiveTab('/plants-overview')}
            >
              Plants Overview
            </Link>
          </li>
         {/*<li className="navbar-item">
            <Link 
              to="/profile" 
              className={activeTab === '/profile' ? 'active' : ''}
              onClick={() => setActiveTab('/profile')}
            > 
              Profile
            </Link>
          </li> */}

        </ul>
      </nav>
      <nav className="navbar mobile">
        <ul className="navbar-list">
          <li className="navbar-item">
            <Link 
              to="/home" 
              className={activeTab === '/home' ? 'active' : ''}
              onClick={() => setActiveTab('/home')}
            >
              <span className="icon home-icon"></span>
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/plants-overview" 
              className={activeTab === '/plants-overview' ? 'active' : ''}
              onClick={() => setActiveTab('/plants-overview')}
            >
              <span className="icon favorites-icon"></span>
            </Link>
          </li>
          {/*<li className="navbar-item">
            <Link 
              to="/profile" 
              className={activeTab === '/profile' ? 'active' : ''}
              onClick={() => setActiveTab('/profile')}
            >
              <span className="icon profile-icon"></span>
            </Link>
          </li> */}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
