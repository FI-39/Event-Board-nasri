import express from 'express';
import cors from 'cors';
import pool from './db/pool.js';
import userRoutes from './routes/userRoutes.js';

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())
app.use('/api/users', userRoutes)

pool.getConnection()
    .then(() => console.log('Database connected!'))
    .catch((err) => console.log('Database error:', err))

app.get('/', (req, res) => {
    res.send('Server is running!')
})

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})