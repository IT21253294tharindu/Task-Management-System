import usercontroller, { getAllUsers } from '../controllers/userController.js';
import { Router } from 'express';

const router = Router();

router.post('/register', usercontroller.register);
router.post('/login', usercontroller.login);
router.get('/',getAllUsers);
router.get('/:id', usercontroller.getUserById);
router.put('/:id', usercontroller.updateUser);
router.delete('/:id', usercontroller.deleteUser);


module.exports = router;