const { Cars } = require("../models/Cars");
const path = require('path');
const fs = require('fs')
const uuid = require('uuid')

class CarsController {
    async getAll(req, res) {
        const cars = await Cars.findAll();
        return res.send(cars);
    }

    async getOne(req, res) {
        const { id } = req.params;
        const car = await Cars.findByPk(id);
        return res.status(200).json({ car: car });
    }
    async create(req, res) {
        try {
            const { name, brand, year, price } = req.body;
            const img = req.files && req.files.img;
            if (!img) {
                return res.status(400).json({ message: 'Файл не найден' });
            }
            let fileName = uuid.v4() + '.jpg'
            let filePath = path.join(__dirname, '..', 'static', fileName)
            await img.mv(filePath)
            const car = await Cars.create({ name, brand, year, price, img: fileName })
            return res.send(`Car was created ${car.name} ${car.year}`)
        } catch (error) {
            console.error(error);
        }
    }
    async delete(req, res) {
        try {
            const { id } = req.params;
            const car = await Cars.findByPk(id);
            await car.destroy()
            return res.status(200).json({ car: car });
        } catch (error) {
            console.error(error);
        }

    }
    async update(req, res) {
        try {
            const { name, brand, year, price, img } = req.body;
            const { id } = req.params;
            const car = await Cars.findByPk(id);
            await car.update({ name, brand, year, price, img })
            return res.status(200).json({ car: car });
        } catch (error) {
            console.error(error);
        }
    }
}

module.exports = new CarsController()