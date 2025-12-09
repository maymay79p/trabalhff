import mongoose from 'mongoose';

const pratoSchema = new mongoose.Schema({
    nome_prato: { type: String, required: true },
    descricao: { type: String, required: true },
    preco: { type: Number, required: true },
    categoria: { type: String, required: true },
    disponibilidade: { type: String, required: true },
    foto: { type: Buffer, required: false }
});

export default mongoose.model('Prato', pratoSchema);