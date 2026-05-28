import jwt from 'jsonwebtoken';

const verfiyToken = (req, res, next) => {

    // Token aus dem Header holen
    const token = req.headers.authorization

    if (!token) {
        return res.status(401).json({ message: 'no token provided' })
    }

    try {
        // Token prüfen
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // Nutzerdaten für die nächste Route speichern
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' })
    }
}

export default verfiyToken