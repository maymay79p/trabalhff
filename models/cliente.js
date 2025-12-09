import mongoose from 'mongoose';

const clienteSchema = new mongoose.Schema({
    nome: String,
    telefone: String,
    email: String,
    endereco: String,
    data_cadastro: Date
});

export default mongoose.model('Cliente', clienteSchema);