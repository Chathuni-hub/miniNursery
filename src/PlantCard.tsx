import React from 'react';
import type { Plant } from './types';

interface Props {
  plant: Plant;
}

const PlantCard: React.FC<Props> = ({ plant }) => {
  const renderLight = () => {
    switch (plant.light) {
      case 'Low': return '🌙';
      case 'Medium': return '☀️';
      case 'Bright': return '🌞';
    }
  };

  const renderWater = () => {
    switch (plant.water) {
      case 'Low': return '💧';
      case 'Moderate': return '💦';
      case 'Frequent': return '🌊';
    }
  };

  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">{plant.name} <small>{plant.scientific}</small></h5>
        <p>{plant.description}</p>
        <div className="mb-2">
          <span className="badge bg-primary me-1">{plant.difficulty}</span>
          {plant.rarity && <span className="badge bg-warning text-dark">{plant.rarity}</span>}
        </div>
        <div className="mb-2">
          Light: {renderLight()} | Water: {renderWater()}
        </div>
        <button className="btn btn-secondary me-1" disabled>View</button>
        <button className="btn btn-success" disabled>Buy</button>
      </div>
    </div>
  );
};

export default PlantCard;
