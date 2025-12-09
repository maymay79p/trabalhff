import express from 'express';
import multer from 'multer';
import PratoController from '../controllers/PratoController.js'

const router = express.Router();
const controle = new PratoController();
const caminhobase = 'prato/';

const storage = multer.memoryStorage();
const upload = multer({ 
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024 
    }
});

router.get('/' + caminhobase + 'add', controle.openAdd)
router.get('/' + caminhobase + 'lst', controle.list)
router.post('/' + caminhobase + 'lst', controle.find)
router.post('/' + caminhobase + 'add', upload.single('foto'), controle.add)
router.get('/' + caminhobase + 'edt/:id', controle.openEdt)
router.post('/' + caminhobase + 'edt/:id', upload.single('foto'), controle.edt)
router.get('/' + caminhobase + 'del/:id', controle.del)

export default router