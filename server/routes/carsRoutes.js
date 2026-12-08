const Router = require('express');
const carsController = require('../controllers/carsController');
const router = new Router();
const authMiddleware = require('../middlewares/authMiddleware')
const checkRoleMiddleware = require('../middlewares/checkRoleMiddleware');

router.get('/:id', authMiddleware, carsController.getOne);
router.delete('/:id', checkRoleMiddleware('ADMIN'), carsController.delete);
router.put('/:id', checkRoleMiddleware('ADMIN'), carsController.update);
router.post('/create', checkRoleMiddleware('ADMIN'), carsController.create);
router.get('/', authMiddleware, carsController.getAll);



module.exports = router;