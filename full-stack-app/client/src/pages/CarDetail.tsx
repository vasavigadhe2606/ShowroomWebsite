import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { Car } from '../types';

const CarDetail: React.FC = () => {
  const { id } = useParams();
  const [car, setCar] = useState<Car | null>(null);

  useEffect(() => {
    api.get(`/cars/${id}`).then(res => setCar(res.data));
  }, [id]);

  if (!car) return <div>Loading...</div>;

  return (
    <div>
      <img src={car.image_url} alt={car.name} width={300} />
      <h2>{car.brand} {car.model}</h2>
      <p>Price: ${car.price}</p>
      <p>Status: {car.status}</p>
      <p>Rating: {car.rating}</p>
    </div>
  );
};

export default CarDetail;