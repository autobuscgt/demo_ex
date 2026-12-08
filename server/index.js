require('dotenv').config();
const path = require('path');
const fs = require('fs')

const express = require('express');
const PORT = 3000;
const app = express();
const cors = require('cors');
const sequelize = require('./config/database')
const models = require('./models/index')
const router = require('./routes/index')

app.use(express.json());
app.use(cors({ origin: '*' }))
app.use('/api', router)
app.use(express.static('static'))

async function start() {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        app.listen(PORT, () => console.log(`server is running on: http://localhost:${PORT}`))
    } catch (error) {
        throw new Error('Error message: \n' + error);
    }
}
start()