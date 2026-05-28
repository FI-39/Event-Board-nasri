import express from 'express';

const router = express.Router()

router.post('/register', (req, res) => {
    res.send('Register route works')
});

router.post('/login', (req, res) => {
    res.send('Login route works')
});

export default router