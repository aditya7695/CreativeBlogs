import express from 'express';
import { login, register , registerAdmin} from '../controllers/authController.js';

const router = express.Router();

router.post('/register' , register);
router.post('/registerAdmin' , registerAdmin);
router.post('/login' , login);

export default router;