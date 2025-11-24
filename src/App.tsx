import React, { useState } from 'react';
import type { Plant } from './types';
import PlantList from './PlantList';
import PlantForm from './PlantForm';
import PlantCard from './PlantCard';

interface Props {
  plants: Plant[];
}

const App: React.FC<Props> = ({ plants }) => {
  const [selectedId, setSelectedId] = useState<number | undefined>(undefined);
  const selectedPlant = plants.find(p => p.id === selectedId) || plants[0];

  return (
    <div className="container my-4">
      <div className="mb-3">
        <input type="text" className="form-control" placeholder="Search plants..." />
      </div>
      <div className="row">
        <div className="col-md-4">
          <PlantList plants={plants} selectedId={selectedId} onSelect={setSelectedId} />
        </div>
        <div className="col-md-8">
          <PlantForm plant={selectedPlant} />
          <hr />
          <PlantCard plant={selectedPlant} />
        </div>
      </div>
    </div>
  );
};

export default App;
