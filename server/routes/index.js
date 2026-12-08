const Router = require('express');
const router = new Router();
const userRoutes = require('./userRoutes');
const carsRoutes = require('./carsRoutes');

router.use('/auth', userRoutes)
router.use('/cars', carsRoutes)

module.exports = router;