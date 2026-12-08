const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const User = sequelize.define('users', {
    id: { type: DataTypes.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true },
    login: { type: DataTypes.STRING, validate: { min: 6 }, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, validate: { min: 8 }, allowNull: false },
    phone_number: { type: DataTypes.STRING, validate: { is: /^\+7\(\d{3}\) \d{3}\-\d{2}\-\d{2}$/ }, allowNull: false },
    role: { type: DataTypes.ENUM('ADMIN', 'USER'), defaultValue: 'USER' },
})

module.exports = { User }