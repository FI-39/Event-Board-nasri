import express from 'express';
import bcrypt from 'bcrypt';
import pool from '../db/pool.js';
import jwt from 'jsonwebtoken';
import verfiyToken from '../middelware/authMiddelware.js';

const router = express.Router();

router.post('/register', async (req, res) => {
    const { username, email, password } = req.body

    try {
        // prüfen ob die email schon registiert ist 
        const [existing] = await pool.query(
            'SELECT * FROM `user` WHERE email = ?',
            [email]
        );

        if (existing.length > 0) {
            return res.status(400).json({ message: 'Email already exists!' })
        }

        // 2. Passwort Anforderungen prüfen
        const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/
        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: 'Password must contain at least 8 characters, one uppercase letter, one number and one special character!'
            })
        }

        // Passwort hashing
        const hashedPassword = await bcrypt.hash(password, 10);

        // Nutzer speichern
        await pool.query(
            'INSERT INTO `user` (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        )

        res.status(201).json({ message: 'User registered successfully!' });

    } catch (error) {
        console.error('Server error:', error);
        res.status(500).json({ error: 'Serverfehler' });
    }
})

router.post('/login', async (req, res) => {
    const { email, password } = req.body

    try {
        // Nutzer in DB suchen 
        const [users] = await pool.query(
            'SELECT * FROM `user` WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(400).json({ message: 'Email not found' })
        }

        const user = users[0]

        // Passwort prüfen
        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(400).json({ message: 'Wrong password' })
        }

        // JWT Token erstellen 
        const token = jwt.sign(
            { id: user.id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        )

        res.status(200).json({
            message: 'Login successful',
            token, // (token: token)
            userId: user.id
        })

    } catch (error) {
        console.error('Login error:', error)
        res.status(500).json({ error: 'Server error' })
    }
})

// Test Route - nur mit Token erreichbar
router.get('/profile', verfiyToken, (req, res) => {
    res.json({
        message: 'You are logged in',
        user: req.user
    })
})

export default router;