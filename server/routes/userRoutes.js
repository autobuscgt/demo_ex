const Router = require('express');
const userController = require('../controllers/userController');
const router = new Router();

router.post('/register', userController.register)
router.get('/', userController.getAllusers)
router.post('/login', userController.login)

module.exports = router;