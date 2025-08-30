import React, { useState } from 'react';
import api from '../api';
import { Car } from '../types';

const CarForm: React.FC<{ token: string; onSuccess: () => void }> = ({ token, onSuccess }) => {
  const [car, setCar] = useState<Partial<Car>>({ status: 'available' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setCar({ ...car, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post('/cars', car, { headers: { Authorization: `Bearer ${token}` } });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="brand" placeholder="Brand" onChange={handleChange} />
      <input name="model" placeholder="Model" onChange={handleChange} />
      <input name="price" placeholder="Price" type="number" onChange={handleChange} />
      <input name="image_url" placeholder="Image URL" onChange={handleChange} />
      <input name="rating" placeholder="Rating" type="number" onChange={handleChange} />
      <select name="status" onChange={handleChange}>
        <option value="available">Available</option>
        <option value="sold">Sold</option>
      </select>
      <button type="submit">Add Car</button>
    </form>
  );
};

export default CarForm;