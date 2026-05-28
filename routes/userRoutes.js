import express from 'express';
import bcrypt from 'bcrypt';
import pool from '../db/pool.js';

const router = express.Router();

router.post('/register', async(req, res) => {
    const { username, email, password } = req.body

    try {
        // prüfen ob die email schon registiert ist 
        const [existing] = await pool.query(
            'SELECT * FROM user WHERE email = ?',
            [email]
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: 'Email already exists!' })
        }

        // Passwort hashing
        const hashedPassword = await bcrypt.hash(password, 10);

        // Nutzer speichern
        await pool.query(
            'INSERT INTO user (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        )

        res.status(201).json({ message: 'User registered successfully!' });

    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ error: 'Serverfehler' });
    }
})

export default router;