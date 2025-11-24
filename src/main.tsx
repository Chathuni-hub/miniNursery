import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import type { Plant } from './types';

const plants: Plant[] = [
   {
    id: 1,
    name: 'Pilea peperomioides',
    scientific: 'Pilea peperomioides',
    difficulty: 'Easy',
    light: 'Medium',
    water: 'Low',
    rarity: 'Uncommon',
    description: 'A small, easy-to-care-for plant with round leaves. Popular for its unique appearance.'
  },
  {
    id: 2,
    name: 'String of Hearts',
    scientific: 'Ceropegia woodii',
    difficulty: 'Medium',
    light: 'Bright',
    water: 'Moderate',
    rarity: 'Rare',
    description: 'A trailing plant with heart-shaped leaves, perfect for hanging pots.'
  },
  {
    id: 3,
    name: 'ZZ Plant',
    scientific: 'Zamioculcas zamiifolia',
    difficulty: 'Easy',
    light: 'Low',
    water: 'Low',
    rarity: 'Common',
    description: 'A hardy indoor plant that tolerates low light and minimal watering.'
  }
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App plants={plants} />
  </React.StrictMode>
);
