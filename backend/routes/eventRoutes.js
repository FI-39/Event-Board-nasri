import express from 'express';
import pool from '../db/pool.js';
import verfiyToken from '../middelware/authMiddelware.js';

const router = express.Router();

// Alle veröffentlichen Events - kein Token nötig
router.get('/', async (req, res) => {
    try {
        const [events] = await pool.query(
            'SELECT * FROM event WHERE is_published = 1'
        )
        res.status(200).json(events)
    } catch (error) {
        res.status(500).json({ error: 'Server error' })
    }
})

// Eignen Events anschauen - Token nötig
router.get('/my', verfiyToken, async (req, res) => {
    try {
        const [events] = await pool.query(
            'SELECT * FROM event WHERE user_id = ?',
            [req.user.id]
        )
        res.status(200).json(events)
    } catch (error) {
        res.status(500).json({ error: 'Server error' })
    }
})

// Neues Event ersetllen - Token nötig
router.post('/', verfiyToken, async (req, res) => {
    const { title, short_description, long_description } = req.body

    try {
        await pool.query(
            'INSERT INTO event (title, short_description, long_description, user_id) VALUES (?, ?, ?, ?)',
            [title, short_description, long_description, req.user.id]
        )
        res.status(201).json({ message: 'Event created successfully' })
    } catch (error) {
        res.status(500).json({ error: 'Server error' })
    }
})

export default router