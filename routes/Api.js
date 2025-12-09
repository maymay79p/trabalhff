import express from 'express';
import Prato from '../models/prato.js';

const router = express.Router();

router.get('/api/pratos', async (req, res) => {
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
        console.error('Erro ao buscar pratos via API:', error);
        res.status(500).json({ error: 'Erro ao buscar pratos' });
    }
});

export default router;