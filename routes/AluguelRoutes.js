import express from 'express';
const router = express.Router();
import AluguelController from '../controllers/AluguelController.js';
const controle = new AluguelController();

router.get('/agendamento', controle.openAdd);
router.post('/agendamento', controle.add);
router.get('/meus-alugueis', controle.list);

export default router;