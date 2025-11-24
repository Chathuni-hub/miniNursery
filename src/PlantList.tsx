import React from 'react';
import type { Plant } from './types';

interface Props {
  plants: Plant[];
  selectedId?: number;
  onSelect: (id: number) => void;
}

const PlantList: React.FC<Props> = ({ plants, selectedId, onSelect }) => {
  return (
    <ul className="list-group">
      {plants.map((plant) => (
        <li
          key={plant.id}
          className={`list-group-item d-flex justify-content-between align-items-center ${selectedId === plant.id ? 'active' : ''}`}
          style={{ cursor: 'pointer' }}
          onClick={() => onSelect(plant.id)}
        >
          <div>
            {plant.name} <br />
            <small>{plant.scientific}</small>
          </div>
          <div>
            <span className="badge bg-primary me-1">{plant.difficulty}</span>
            {plant.rarity && <span className="badge bg-warning text-dark">{plant.rarity}</span>}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default PlantList;
