import React from 'react';
import type { Plant } from './types';

interface Props {
  plant?: Plant;
}

const PlantForm: React.FC<Props> = ({ plant }) => {
  return (
    <form>
      <div className="mb-3">
        <label className="form-label">Plant Name</label>
        <input type="text" className="form-control" disabled value={plant?.name || ''} />
      </div>
      <div className="mb-3">
        <label className="form-label">Scientific Name</label>
        <input type="text" className="form-control" disabled value={plant?.scientific || ''} />
      </div>
      <div className="mb-3">
        <label className="form-label">Difficulty</label>
        <select className="form-select" disabled value={plant?.difficulty || ''}>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Light</label>
        <select className="form-select" disabled value={plant?.light || ''}>
          <option>Low</option>
          <option>Medium</option>
          <option>Bright</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Water</label>
        <select className="form-select" disabled value={plant?.water || ''}>
          <option>Low</option>
          <option>Moderate</option>
          <option>Frequent</option>
        </select>
      </div>
      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea className="form-control" disabled value={plant?.description || ''}></textarea>
      </div>
      <button className="btn btn-primary me-1" disabled>Add Plant</button>
      <button className="btn btn-secondary" disabled>Clear</button>
    </form>
  );
};

export default PlantForm;
