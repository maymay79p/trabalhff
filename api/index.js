import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

import '../config/conexao.js';
import clienteRoutes from '../routes/ClienteRoutes.js';
import pedidoRoutes from '../routes/PedidoRoutes.js';
import pratoRoutes from '../routes/PratoRoutes.js';
import funcionarioRoutes from '../routes/FuncionarioRoutes.js';


const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

const __filename = fileURLToPath(import.meta.url);

const __dirname = dirname(__filename);

// Servir arquivos estáticos
app.use(express.static(join(__dirname, '../public')));
app.set('views', join(__dirname, '../views'));

// Rota para a página inicial
app.get('/', (req, res) => {
    res.render('index'); 
});

// Rotas
app.use(clienteRoutes);
app.use(pedidoRoutes);
app.use(pratoRoutes);
app.use(funcionarioRoutes); // Rotas de funcionários
app.listen(3001)
// Exporta o handler compatível com Vercel
export default app;