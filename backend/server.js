import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db/pool.js';
import userRoutes from './routes/userRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import path from 'path'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use('/api/users', userRoutes)
app.use('/api/events', eventRoutes)
app.use(express.static(
    path.join(import.meta.dirname, 'public')
))

pool.getConnection()
    .then(() => console.log('Database connected!'))
    .catch((err) => console.log('Database error:', err))

app.get('/', (req, res) => {
    res.send('Server is running!')
})

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://meinprojekt.local:${PORT}`);
});