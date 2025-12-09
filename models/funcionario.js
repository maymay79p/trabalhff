import mongoose from 'mongoose';

const funcionarioSchema = new mongoose.Schema({
    nome: String,
    cargo: String,
    telefone: String,
    email: String,
    data_admissao: Date,
    salario: Number
});

export default mongoose.model('Funcionario', funcionarioSchema);