import React, { createContext, useState, useContext } from 'react';

const SavedCareersContext = createContext();

export const useSavedCareers = () => {
  const context = useContext(SavedCareersContext);
  if (!context) {
    throw new Error('useSavedCareers must be used within a SavedCareersProvider');
  }
  return context;
};

export const SavedCareersProvider = ({ children }) => {
  const [savedCareers, setSavedCareers] = useState([]);

  // Add career to saved list
  const addCareer = (career) => {
    setSavedCareers(prev => {
      // Check if career already exists
      const exists = prev.find(item => item.id === career.id);
      if (exists) {
        return prev; // Don't add duplicates
      }
      return [...prev, { ...career, quantity: 1 }];
    });
  };

  // Remove career from saved list
  const removeCareer = (careerId) => {
    setSavedCareers(prev => prev.filter(item => item.id !== careerId));
  };

  // Clear all saved careers
  const clearSavedCareers = () => {
    setSavedCareers([]);
  };

  // Get total number of saved careers
  const getTotalSaved = () => {
    return savedCareers.length;
  };

  // Get total estimated cost
  const getTotalCost = () => {
    return savedCareers.reduce((total, item) => total + (item.price || 0), 0);
  };

  const value = {
    savedCareers,
    addCareer,
    removeCareer,
    clearSavedCareers,
    getTotalSaved,
    getTotalCost
  };

  return (
    <SavedCareersContext.Provider value={value}>
      {children}
    </SavedCareersContext.Provider>
  );
};

export default SavedCareersContext;