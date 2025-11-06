import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSavedCareers } from '../context/SavedCareersContext';
import Login from './Login';
import Signup from './Signup';
import './Navbar.css';

const Navbar = () => {
  const { getTotalSaved } = useSavedCareers();
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowSignup(false);
  };

  const handleSignupClick = () => {
    setShowSignup(true);
    setShowLogin(false);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowSignup(false);
  };

  const switchToSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const switchToLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <Link to="/">
              <h2>CareerGuide</h2>
            </Link>
          </div>
          
          <div className="nav-menu">
            <Link to="/" className="nav-link">
              Home
            </Link>
            <Link to="/careers" className="nav-link">
              Career Paths
            </Link>
            <Link to="/saved-careers" className="nav-link saved-careers-link">
              Saved Careers
              {getTotalSaved() > 0 && (
                <span className="saved-count-badge">{getTotalSaved()}</span>
              )}
            </Link>
            <Link to="/counseling" className="nav-link">
              Counseling
            </Link>
          </div>

          <div className="nav-auth">
            <button className="btn btn-outline" onClick={handleLoginClick}>
              Sign In
            </button>
            <button className="btn btn-primary" onClick={handleSignupClick}>
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      <Login 
        isOpen={showLogin}
        onClose={handleCloseModals}
        onSwitchToSignup={switchToSignup}
      />

      <Signup 
        isOpen={showSignup}
        onClose={handleCloseModals}
        onSwitchToLogin={switchToLogin}
      />
    </>
  );
};

export default Navbar;