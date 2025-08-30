import { Request, Response } from 'express';
import { pool } from '../utils/db';
import { Car } from '../models/car';

export async function getCars(req: Request, res: Response) {
  const { brand, price, status } = req.query;
  let query = 'SELECT * FROM cars WHERE 1=1';
  const params: any[] = [];
  if (brand) { query += ' AND brand = ?'; params.push(brand); }
  if (price) { query += ' AND price <= ?'; params.push(price); }
  if (status) { query += ' AND status = ?'; params.push(status); }
  const [rows] = await pool.query(query, params);
  res.json(rows);
}

export async function getCar(req: Request, res: Response) {
  const [rows] = await pool.query('SELECT * FROM cars WHERE id = ?', [req.params.id]);
  const car = (rows as any[])[0];
  if (!car) return res.status(404).json({ message: 'Car not found' });
  res.json(car);
}

export async function addCar(req: Request, res: Response) {
  const { name, brand, model, price, image_url, rating, status } = req.body as Car;
  await pool.query(
    'INSERT INTO cars (name, brand, model, price, image_url, rating, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [name, brand, model, price, image_url, rating, status]
  );
  res.status(201).json({ message: 'Car added' });
}

export async function updateCarStatus(req: Request, res: Response) {
  const { status } = req.body;
  await pool.query('UPDATE cars SET status = ? WHERE id = ?', [status, req.params.id]);
  res.json({ message: 'Status updated' });
}

export async function deleteCar(req: Request, res: Response) {
  await pool.query('DELETE FROM cars WHERE id = ?', [req.params.id]);
  res.json({ message: 'Car deleted' });
}