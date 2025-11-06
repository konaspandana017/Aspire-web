import React from 'react';
import './CareerCard.css';

const CareerCard = ({ career, onSaveCareer }) => {
  const handleSaveCareer = () => {
    onSaveCareer(career);
    alert(`${career.name} added to your saved careers!`);
  };

  return (
    <div className="career-card">
      <div className="career-image">
        <img src={career.image} alt={career.name} />
      </div>
      <div className="career-content">
        <h3>{career.name}</h3>
        <p className="career-price">Program Guide: ${career.price}</p>
        <p className="career-description">{career.description}</p>
        <div className="career-features">
          <h4>Key Benefits:</h4>
          <ul>
            {career.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
        <div className="career-actions">
          <button className="explore-btn">Explore Path</button>
          <button className="save-btn" onClick={handleSaveCareer}>
            Save Career
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareerCard;