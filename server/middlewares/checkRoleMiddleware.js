const jwt = require('jsonwebtoken')
module.exports = function (role) {
    return (req, res, next) => {
        try {
            if (req.method === 'OPTIONS') {
                next()
            }
            const authHeader = req.headers.authorization;
            if (!authHeader) return res.status(401).json({ message: 'Нет заголовка авторизации' });
            const token = authHeader.split(' ')[1];
            if (!token) return res.status(401).json({ message: 'Нет заголовка авторизации' });
            const decoded = jwt.sign(token, process.env.SECRET_KEY);
            if (!decoded) return res.status(401).json({ message: 'Токен истек' });
            if (decoded.role != role) {
                if (!decoded) return res.status(403).json({ message: 'forbidden' });
            }
            req.user = decoded;
            next()
        } catch (error) {
            return res.status(500).json({ message: ' token error' })
        }
    }
}