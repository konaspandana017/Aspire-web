import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SavedCareersProvider } from './context/SavedCareersContext';
import Navbar from './components/Navbar';
import Home from './components/Home';
import CareerList from './components/CareerList';
import SavedCareers from './components/SavedCareers';
import './App.css';

function App() {
  return (
    <SavedCareersProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/careers" element={<CareerList />} />
              <Route path="/saved-careers" element={<SavedCareers />} />
            </Routes>
          </main>
        </div>
      </Router>
    </SavedCareersProvider>
  );
}

export default App;