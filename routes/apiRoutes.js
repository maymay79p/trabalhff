// routes/apiRoutes.js
import express from 'express';
import Prato from '../models/prato.js';

const router = express.Router();

// Rota GET /api/pratos - Retorna todos os pratos DISPONÍVEIS
router.get('/api/pratos', async (req, res) => {
    try {
        console.log('📡 API /api/pratos foi chamada');

        const pratos = await Prato.find({ disponibilidade: 'Disponível' });
        console.log(`✅ Pratos DISPONÍVEIS: ${pratos.length}`);

        // Formatar os pratos para o frontend
        const pratosFormatados = pratos.map(prato => {
            // Verificar se tem foto e converter para base64
            let fotoUrl = null;
            
            if (prato.foto && Buffer.isBuffer(prato.foto)) {
                try {
                    // Converter Buffer para base64
                    fotoUrl = `data:image/jpeg;base64,${prato.foto.toString('base64')}`;
                } catch (error) {
                    console.error('Erro ao converter foto:', error);
                }
            }
            
            return {
                id: prato._id.toString(),
                _id: prato._id.toString(),
                nome_prato: prato.nome_prato,
                descricao: prato.descricao,
                preco: prato.preco,
                categoria: prato.categoria,
                disponibilidade: prato.disponibilidade,
                foto: fotoUrl || 'https://images.unsplash.com/photo-1697652974652-a2336106043b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYXBhbmVzZSUyMHJhbWVuJTIwYm93bHxlbnwxfHx8fDE3NjQyMDQ1ODR8MA&ixlib=rb-4.1.0&q=80&w=1080'
            };
        });
        
        console.log(`🚀 Enviando ${pratosFormatados.length} pratos para o frontend`);
        res.json(pratosFormatados);
        
    } catch (error) {
        console.error('❌ ERRO na API /api/pratos:', error);
        res.status(500).json({ 
            error: 'Erro ao buscar pratos',
            message: error.message,
            stack: error.stack // Mostrar stack trace para debug
        });
    }
});

// Rota de teste simples
router.get('/api/teste', (req, res) => {
    res.json({
        status: 'ok',
        message: 'API está funcionando!',
        timestamp: new Date().toISOString()
    });
});

// Rota para contar pratos
router.get('/api/contar', async (req, res) => {
    try {
        const total = await Prato.countDocuments();
        const disponiveis = await Prato.countDocuments({ disponibilidade: 'Disponível' });
        
        res.json({
            total: total,
            disponiveis: disponiveis,
            indisponiveis: total - disponiveis
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;