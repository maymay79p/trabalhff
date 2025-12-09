import Prato from '../models/prato.js'

export default class PratoController{
    constructor(caminhoBase = 'prato/') {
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
            const { nome_prato, descricao, preco, categoria, disponibilidade } = req.body;
            const novoPrato = { 
                nome_prato, 
                descricao, 
                preco, 
                categoria, 
                disponibilidade 
            };

            if (req.file) {
                novoPrato.foto = req.file.buffer;
            }

            await Prato.create(novoPrato);
            res.redirect('/' + this.caminhoBase + 'lst');
        } catch (error) {
            console.error("Erro ao adicionar prato:", error);
            res.status(500).send("Erro ao adicionar prato. Verifique os dados e tente novamente.");
        }
    }

    
    list = async (req, res) => {
        try {
            const pratos = await Prato.find({});

            const resposta = pratos.map(prato => ({
                id: prato._id,
                nome_prato: prato.nome_prato,
                descricao: prato.descricao,
                preco: prato.preco,
                categoria: prato.categoria,
                disponibilidade: prato.disponibilidade,
                foto: prato.foto && Buffer.isBuffer(prato.foto)
                    ? `data:image/png;base64,${prato.foto.toString('base64')}`
                    : null
            }));

            res.render(this.caminhoBase + 'lst', { Pratos: resposta });
        } catch (error) {
            console.error("Erro ao listar pratos:", error);
            res.status(500).send("Erro interno do servidor.");
        }
    }


    find = async (req, res) => {
        try {
            const filtro = req.body.filtro;
            const pratos = await Prato.find({
                nome_prato: {
                    $regex: filtro,
                    $options: "i"
                }
            });

            const resposta = pratos.map(prato => ({
                id: prato._id,
                nome_prato: prato.nome_prato,
                descricao: prato.descricao,
                preco: prato.preco,
                categoria: prato.categoria,
                disponibilidade: prato.disponibilidade,
                foto: prato.foto && Buffer.isBuffer(prato.foto)
                    ? `data:image/png;base64,${prato.foto.toString('base64')}`
                    : null
            }));

            res.render(this.caminhoBase + 'lst', { Pratos: resposta });
        } catch (error) {
            console.error("Erro ao buscar pratos:", error);
            res.status(500).send("Erro ao buscar pratos.");
        }
    }

    openEdt = async (req, res) => {
        try {
            const id = req.params.id;
            const prato = await Prato.findById(id);

            if (!prato) {
                return res.status(404).send("Prato não encontrado.");
            }
            
            const resposta = {
                id: prato._id,
                nome_prato: prato.nome_prato,
                descricao: prato.descricao,
                preco: prato.preco,
                categoria: prato.categoria,
                disponibilidade: prato.disponibilidade,
                foto: prato.foto && Buffer.isBuffer(prato.foto)
                    ? `data:image/png;base64,${prato.foto.toString('base64')}`
                    : null
            };

            res.render(this.caminhoBase + "edt", { Prato: resposta });
        } catch (error) {
            console.error("Erro ao abrir página de edição:", error);
            res.status(500).send("Erro interno do servidor.");
        }
    }


    edt = async (req, res) => {
        try {
            const id = req.params.id;
            const newData = {
                nome_prato: req.body.nome_prato,
                descricao: req.body.descricao,
                preco: req.body.preco,
                categoria: req.body.categoria,
                disponibilidade: req.body.disponibilidade
            };

            if (req.file) {
                newData.foto = req.file.buffer;
            }

            await Prato.findByIdAndUpdate(id, newData);
            res.redirect('/' + this.caminhoBase + 'lst');
        } catch (error) {
            console.error("Erro ao editar prato:", error);
            res.status(500).send("Erro ao editar prato.");
        }
    }

    del = async (req, res) => {
        try {
            await Prato.findByIdAndDelete(req.params.id);
            res.redirect('/' + this.caminhoBase + 'lst');
        } catch (error) {
            console.error("Erro ao deletar prato:", error);
            res.status(500).send("Erro ao deletar prato.");
        }
    }
}