import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import './config/conexao.js';
import veiculoRoutes from './routes/VeiculoRoutes.js';
import aluguelRoutes from './routes/AluguelRoutes.js';

const PORT = 3001;
const app = express();

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.static(join(__dirname, '/public')));
app.set('views', join(__dirname, '/views'));

app.use(veiculoRoutes);
app.use(aluguelRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

export default app;