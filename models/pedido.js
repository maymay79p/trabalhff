import mongoose from 'mongoose';

const pedidoSchema = new mongoose.Schema({
    data_pedido: Date,
    valor_total: Number,
    status: String,
    forma_pagamento: String,
    id_cliente: Number,
    id_funcionario: Number
});

export default mongoose.model('Pedido', pedidoSchema);