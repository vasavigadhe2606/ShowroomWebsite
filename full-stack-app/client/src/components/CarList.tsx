import React, { useEffect, useState } from 'react';
import api from '../api';
import CarCard from './CarCard';
import { Car } from '../types';

const CarList: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [brand, setBrand] = useState('');
  const [price, setPrice] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    api.get('/cars', { params: { brand, price, status } })
      .then(res => setCars(res.data));
  }, [brand, price, status]);

  return (
    <div>
      <div>
        <input placeholder="Brand" value={brand} onChange={e => setBrand(e.target.value)} />
        <input placeholder="Max Price" value={price} onChange={e => setPrice(e.target.value)} />
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All</option>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
      </div>
      <div className="car-list">
        {cars.map(car => <CarCard key={car.id} car={car} />)}
      </div>
    </div>
  );
};

export default CarList;