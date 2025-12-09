import Pedido from '../models/pedido.js';

export default class PedidoController {
    constructor(caminhoBase = 'pedido/') {
        this.caminhoBase = caminhoBase;
    }

    openAdd = async (req, res) => {
        try {
            res.render(this.caminhoBase + "add");
        } catch (error) {
            console.error("Erro ao abrir formulário de adição:", error);
            res.status(500).send("Erro interno do servidor.");
        }
    }

    add = async (req, res) => {
        try {
            await Pedido.create({
                data_pedido: new Date(),
                valor_total: req.body.valor_total,
                status: req.body.status,
                forma_pagamento: req.body.forma_pagamento,
                id_cliente: req.body.id_cliente,
                id_funcionario: req.body.id_funcionario
            });
            res.redirect('/' + this.caminhoBase + 'lst');
        } catch (error) {
            console.error("Erro ao adicionar pedido:", error);
            res.status(500).send("Erro ao adicionar pedido. Verifique os dados e tente novamente.");
        }
    }

    list = async (req, res) => {
        try {
            const pedidos = await Pedido.find({});
            res.render(this.caminhoBase + 'lst', { Pedidos: pedidos });
        } catch (error) {
            console.error("Erro ao listar pedidos:", error);
            res.status(500).send("Erro interno do servidor.");
        }
    }

    openEdt = async (req, res) => {
        try {
            const id = req.params.id;
            const pedido = await Pedido.findById(id);

            if (!pedido) {
                return res.status(404).send("Pedido não encontrado.");
            }

            res.render(this.caminhoBase + "edt", { Pedido: pedido });
        } catch (error) {
            console.error("Erro ao abrir página de edição:", error);
            res.status(500).send("Erro interno do servidor.");
        }
    }

    edt = async (req, res) => {
        try {
            await Pedido.findByIdAndUpdate(req.params.id, req.body);
            res.redirect('/' + this.caminhoBase + 'lst');
        } catch (error) {
            console.error("Erro ao editar pedido:", error);
            res.status(500).send("Erro ao editar pedido.");
        }
    }

    del = async (req, res) => {
        try {
            await Pedido.findByIdAndDelete(req.params.id);
            res.redirect('/' + this.caminhoBase + 'lst');
        } catch (error) {
            console.error("Erro ao deletar pedido:", error);
            res.status(500).send("Erro ao deletar pedido.");
        }
    }
}