import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { apiLimiter } from './middleware/rateLimiter';
import authRoutes from './routes/authRoutes';
import carRoutes from './routes/carRoutes';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(apiLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);

app.get('/', (_, res) => res.send('Showroom API Running!'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));