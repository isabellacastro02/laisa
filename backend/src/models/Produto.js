const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
  nome: { type: String, required: true, trim: true, minlength: 2, maxlength: 120 },
  preco: { type: Number, required: true, min: 0.01 },
  descricao: { type: String, default: '', trim: true, maxlength: 1000 },
  categoria: { type: String, required: true, trim: true, default: 'Outros' },
  foto: { type: String, required: true, trim: true },
  status: { type: String, enum: ['disponivel', 'vendido'], default: 'disponivel' }
}, { timestamps: true, versionKey: false, collection: 'produtos' });

module.exports = mongoose.model('Produto', produtoSchema);
