import express from 'express';
const router = express.Router();
import VeiculoController from '../controllers/VeiculoController.js';
const controle = new VeiculoController();

router.get('/', controle.list);

export default router;