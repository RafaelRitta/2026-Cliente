import express from 'express';
const router = express.Router();
import ClienteController from '../controllers/ClienteController.js';
const controle = new ClienteController();

router.get('/login', controle.openLogin);
router.post('/login', controle.login);
router.post('/cadastro', controle.add);
router.get('/logout', controle.logout);

export default router;