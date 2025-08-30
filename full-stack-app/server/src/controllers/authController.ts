import { Request, Response } from 'express';
import { pool } from '../utils/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import config from '../config';

export async function register(req: Request, res: Response) {
  const { username, password, role } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Missing fields' });

  const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
  if ((rows as any[]).length > 0) return res.status(409).json({ message: 'User exists' });

  const hashed = await bcrypt.hash(password, 10);
  await pool.query('INSERT INTO users (username, password, role) VALUES (?, ?, ?)', [username, hashed, role || 'user']);
  res.status(201).json({ message: 'User registered' });
}

export async function login(req: Request, res: Response) {
  const { username, password } = req.body;
  const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
  const user = (rows as any[])[0];
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, config.jwtSecret, { expiresIn: '1h' });
  res.json({ token, role: user.role });
}