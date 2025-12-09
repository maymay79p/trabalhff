import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import './config/conexao.js';
import clienteRoutes from './routes/ClienteRoutes.js';
import pedidoRoutes from './routes/PedidoRoutes.js';
import pratoRoutes from './routes/PratoRoutes.js';
import funcionarioRoutes from './routes/FuncionarioRoutes.js';


import Prato from './models/prato.js';

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
app.use(express.static(join(__dirname, '/public')));
app.set('views', join(__dirname, '/views'));


app.get('/', async (req, res) => {
    try {
        console.log(' Buscando pratos para página inicial...');
        
  
        const pratos = await Prato.find({ 
            disponibilidade: 'Disponível' 
        }).sort({ categoria: 1, nome_prato: 1 });
        
        console.log(`✅ Encontrados ${pratos.length} pratos disponíveis`);
        
        const pratosFormatados = pratos.map(prato => ({
            _id: prato._id,
            nome_prato: prato.nome_prato,
            descricao: prato.descricao,
            preco: prato.preco,
            categoria: prato.categoria,
            disponibilidade: prato.disponibilidade,
            foto: prato.foto ? `data:image/jpeg;base64,${prato.foto.toString('base64')}` : null
        }));
        
    
        res.render('index', { 
            title: 'Manpuku - Restaurante',
            pratos: pratosFormatados,
            error: null 
        });
    } catch (error) {
        console.error('Erro ao buscar pratos para página inicial:', error);
       
        res.render('index', { 
            title: 'Manpuku - Restaurante',
            pratos: [],
            error: error.message 
        });
    }
});


app.get('/teste', async (req, res) => {
    try {
        const todosPratos = await Prato.find({});
        const pratosDisponiveis = await Prato.find({ disponibilidade: 'Disponível' });
        
        res.json({
            totalPratos: todosPratos.length,
            totalDisponiveis: pratosDisponiveis.length,
            todosPratos: todosPratos.map(p => ({
                id: p._id,
                nome: p.nome_prato,
                categoria: p.categoria,
                disponibilidade: p.disponibilidade,
                temFoto: !!p.foto
            })),
            disponiveis: pratosDisponiveis.map(p => ({
                id: p._id,
                nome: p.nome_prato,
                categoria: p.categoria
            }))
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


app.use(clienteRoutes);
app.use(pedidoRoutes);
app.use(pratoRoutes);
app.use(funcionarioRoutes);

app.get('/api/pratos', async (req, res) => {
    try {
        const pratos = await Prato.find({ disponibilidade: 'Disponível' });
        
        const pratosFormatados = pratos.map(prato => ({
            id: prato._id,
            nome_prato: prato.nome_prato,
            descricao: prato.descricao,
            preco: prato.preco,
            categoria: prato.categoria,
            foto: prato.foto ? `data:image/jpeg;base64,${prato.foto.toString('base64')}` : null
        }));
        
        res.json(pratosFormatados);
    } catch (error) {
        console.error('Erro na API de pratos:', error);
        res.status(500).json({ error: 'Erro ao buscar pratos' });
    }
});

export default app;