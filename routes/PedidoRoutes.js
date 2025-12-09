import express from 'express';
import PedidoController from '../controllers/PedidoController.js'

// Configuração do Router e do Controller
const router = express.Router();
const controle = new PedidoController();
const caminhobase = 'pedido/'; // Caminho base para as rotas de pedido

router.get('/' + caminhobase + 'add', controle.openAdd)
router.get('/' + caminhobase + 'lst', controle.list)
router.post('/' + caminhobase + 'add', controle.add)
router.get('/' + caminhobase + 'edt/:id', controle.openEdt)
router.post('/' + caminhobase + 'edt/:id', controle.edt)
router.get('/' + caminhobase + 'del/:id', controle.del)

export default router