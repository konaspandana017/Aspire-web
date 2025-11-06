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

  const addCareer = (career) => {
    setSavedCareers(prev => {
      const exists = prev.find(item => item.id === career.id);
      if (exists) {
        return prev;
      }
      return [...prev, { ...career, quantity: 1 }];
    });
  };

  const removeCareer = (careerId) => {
    setSavedCareers(prev => prev.filter(item => item.id !== careerId));
  };

  const clearSavedCareers = () => {
    setSavedCareers([]);
  };

  const getTotalSaved = () => {
    return savedCareers.length;
  };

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