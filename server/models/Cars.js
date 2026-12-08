const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const Cars = sequelize.define('cars', {
    id: { type: DataTypes.INTEGER, allowNull: false, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, validate: { min: 6 }, allowNull: false },
    brand: { type: DataTypes.STRING, allowNull: false },
    year: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.DECIMAL, allowNull: false },
    img: { type: DataTypes.STRING, allowNull: true }
})

module.exports = { Cars };