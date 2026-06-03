import express from 'express';
import pool from '../db/pool.js';
import verfiyToken from '../middelware/authMiddelware.js';
import upload from '../middelware/upload.js'

const router = express.Router();

// Alle veröffentlichen Events - kein Token nötig
router.get('/', async (req, res) => {
    try {
        const [events] = await pool.query(
            'SELECT event.*, user.username FROM event JOIN user ON event.user_id = user.id WHERE event.is_published = 1'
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

// Ein einzelnes Event - kein Token nötig
router.get('/:id', async (req, res) => {
    const eventId = req.params.id

    try {
        const [events] = await pool.query(
            'SELECT event.*, user.username FROM event JOIN user ON event.user_id = user.id WHERE event.is_published = 1',
            [eventId]
        )

        if (events.length === 0) {
            return res.status(404).json({ message: 'Event not found' })
        }

        res.status(200).json(events[0])

    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Server error' })
    }
})

// Neues Event ersetllen 
router.post('/', verfiyToken, upload.single('image'), async (req, res) => {
    const { title, short_description, long_description } = req.body
    const image = req.file ? req.file.filename : null

    try {
        await pool.query(
            'INSERT INTO event (title, short_description, long_description, image, user_id) VALUES (?, ?, ?, ?, ?)',
            [title, short_description, long_description, image, req.user.id]
        )
        res.status(201).json({ message: 'Event created successfully' })
    } catch (error) {
        res.status(500).json({ error: 'Server error' })
    }
})

// Event bearbeiten 
router.put('/:id', verfiyToken, async (req, res) => {
    const { title, short_description, long_description } = req.body
    const eventId = req.params.id

    try {
        // Event suchen
        const [event] = await pool.query(
            'SELECT * FROM event WHERE id = ? AND user_id = ?',
            [eventId, req.user.id]
        )

        if (event.length === 0) {
            return res.status(404).json({ message: 'Event not found' })
        }

        // Event bearbeiten 
        await pool.query(
            'UPDATE event SET title = ?, short_description = ?, long_description = ? WHERE id = ?',
            [title, short_description, long_description, eventId]
        )

        res.status(200).json({ message: 'Event updated successfully' })

    } catch (error) {
        console.error('Update error: ', error)
        res.status(500).json({ error: 'Server error' })
    }
})

// Event löschen
router.delete('/:id', verfiyToken, async (req, res) => {
    const eventId = req.params.id

    try {
        const [event] = await pool.query(
            'SELECT * FROM event WHERE id = ? AND user_id = ?',
            [eventId, req.user.id]
        )

        if (event.length === 0) {
            return res.status(404).json({ message: 'Event nor found' })
        }

        await pool.query(
            'DELETE FROM event WHERE id = ?',
            [eventId]
        )

        res.status(200).json({ message: 'Event deleted successfully' })

    } catch (error) {
        console.error('Delete error:', error)
        res.status(500).json({ error: 'Server error' })
    }
})

// Event veröffentlichen 
router.put('/:id/publish', verfiyToken, async (req, res) => {
    const eventId = req.params.id

    try {
        const [event] = await pool.query(
            'SELECT * FROM event WHERE id = ? AND user_id = ?',
            [eventId, req.user.id]
        )

        if (event.length === 0) {
            return res.status(404).json({ message: 'Event not found' })
        }

        await pool.query(
            'UPDATE event SET is_published = 1 WHERE id = ?',
            [eventId]
        )

        res.status(200).json({ message: 'Event published successfully' })

    } catch (error) {
        console.error('Publish error:', error)
        res.status(500).json({ error: 'Server error' })
    }
})

export default router