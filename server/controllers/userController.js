const { User } = require("../models/User")
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const generateJWT = (login, role) => {
    return jwt.sign({ login, role }, process.env.SECRET_KEY, { expiresIn: '24h' })
}

class UserController {
    async getAllusers(req, res) {
        const users = await User.findAll();
        return res.send(users);
    }
    async login(req, res) {
        try {
            const { login, password } = req.body;
            const candidate = await User.findOne({ where: { login } })
            if (!candidate) {
                throw new Error('Not Exist')
            }
            const matchedPassword = await bcrypt.compare(password, candidate.password);
            if (!matchedPassword) throw new Error('Not exist')
            const token = generateJWT(candidate.login, candidate.role)
            return res.status(200).json({ token: token })
        } catch (error) {
            return res.status(401).json({ message: '401 status: NOT AUTH' })
        }
    }
    async register(req, res) {
        try {
            const { login, password, phone_number, role } = req.body;
            const candidate = await User.findOne({ where: { login } })
            if (candidate) {
                throw new Error('Already Exist')
            }
            const hashedPassword = await bcrypt.hash(password, 10);
            const newUser = await User.create({ login, password: hashedPassword, phone_number, role })
            const token = generateJWT(newUser.login, newUser.role);
            return res.status(200).json({ token: token })
        } catch (error) {
            return res.status(402).json({ message: '401 status: NOT AUTH', error })
        }
    }
}

module.exports = new UserController()