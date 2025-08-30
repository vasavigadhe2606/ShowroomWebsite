import React from 'react';
import { Car } from '../types';

const CarCard: React.FC<{ car: Car; onClick?: () => void }> = ({ car, onClick }) => (
  <div className="car-card" onClick={onClick}>
    <img src={car.image_url} alt={car.name} width={200} />
    <h3>{car.brand} {car.model}</h3>
    <p>Price: ${car.price}</p>
    <p>Status: {car.status}</p>
    <p>Rating: {car.rating}</p>
  </div>
);

export default CarCard;