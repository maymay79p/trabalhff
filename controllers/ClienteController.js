import Cliente from '../models/cliente.js';
import Prato from '../models/prato.js';

export default class ClienteController {
    constructor(caminhoBase = 'cliente/') {
        this.caminhoBase = caminhoBase;
    }

    openAdd = async (req, res) => {
        const pratos = await Prato.find({});
        res.render(this.caminhoBase + "add", { Pratos: pratos });
    }

    add = async (req, res) => {
        await Cliente.create({
            nome: req.body.nome,
            telefone: req.body.telefone,
            email: req.body.email,
            endereco: req.body.endereco,
            data_cadastro: new Date()
        });
        res.redirect('/' + this.caminhoBase + 'add');
    }

    list = async (req, res) => {
        const clientes = await Cliente.find({});
        const pratos = await Prato.find({});
        res.render(this.caminhoBase + 'lst', { Clientes: clientes, Pratos: pratos });
    }

    find = async (req, res) => {
        const filtro = req.body.filtro;
        const resultado = await Cliente.find({
            nome: {
                $regex: filtro,
                $options: "i"
            }
        });
        res.render(this.caminhoBase + 'lst', { Clientes: resultado });
    }

    openEdt = async (req, res) => {
        const id = req.params.id;
        const cliente = await Cliente.findById(id);
        res.render(this.caminhoBase + "edt", { Cliente: cliente });
    }

    edt = async (req, res) => {
        await Cliente.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/' + this.caminhoBase + 'lst');
    }

    del = async (req, res) => {
        await Cliente.findByIdAndDelete(req.params.id);
        res.redirect('/' + this.caminhoBase + 'lst');
    }
}