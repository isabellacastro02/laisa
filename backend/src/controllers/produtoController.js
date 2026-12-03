const mongoose = require('mongoose');
const Produto = require('../models/Produto');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

async function salvarFoto(fotoArquivo) {
  if (!fotoArquivo) return undefined;
  const match = /^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=]+)$/.exec(fotoArquivo);
  if (!match) throw new Error('Arquivo de imagem inválido. Envie JPG, PNG, WEBP ou GIF.');
  const buffer = Buffer.from(match[2], 'base64');
  if (buffer.length > 5 * 1024 * 1024) throw new Error('A imagem deve ter no máximo 5 MB.');
  const extensao = match[1] === 'jpeg' ? 'jpg' : match[1];
  const nome = `${crypto.randomUUID()}.${extensao}`;
  const pasta = path.join(__dirname, '../../uploads');
  await fs.promises.mkdir(pasta, { recursive: true });
  await fs.promises.writeFile(path.join(pasta, nome), buffer);
  return `/uploads/${nome}`;
}

function normalizarPreco(valor) {
  if (typeof valor === 'string') return Number(valor.replace(/\\./g, '').replace(',', '.'));
  return Number(valor);
}
function validar(dados, parcial = false) {
  const erros = [];
  if (!parcial || dados.nome !== undefined) {
    if (typeof dados.nome !== 'string' || dados.nome.trim().length < 2) erros.push('Informe o nome do produto.');
  }
  if (!parcial || dados.preco !== undefined) {
    const preco = normalizarPreco(dados.preco);
    if (!Number.isFinite(preco) || preco <= 0) erros.push('Informe um preço válido maior que zero.');
    else dados.preco = preco;
  }
  if (!parcial || dados.foto !== undefined) {
    if (typeof dados.foto !== 'string' || !dados.foto.trim()) erros.push('Selecione uma foto para o produto.');
  }
  if (dados.status !== undefined && !['disponivel', 'vendido'].includes(dados.status)) erros.push('Status inválido.');
  return erros;
}
exports.healthCheck = (req, res) => res.json({ sucesso: true, mensagem: 'API Laisa Desapegos funcionando.', banco: mongoose.connection.readyState === 1 ? 'conectado' : 'desconectado' });
exports.listar = async (req, res, next) => {
  try {
    const filtro = {};
    if (req.query.status && ['disponivel', 'vendido'].includes(req.query.status)) filtro.status = req.query.status;
    if (req.query.categoria) filtro.categoria = req.query.categoria;
    res.json(await Produto.find(filtro).sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
exports.buscarPorId = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ mensagem: 'ID inválido.' });
    const produto = await Produto.findById(req.params.id);
    if (!produto) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    res.json(produto);
  } catch (e) { next(e); }
};
exports.criar = async (req, res, next) => {
  try {
    const dados = { ...req.body };
    if (dados.fotoArquivo) dados.foto = await salvarFoto(dados.fotoArquivo);
    const erros = validar(dados);
    if (erros.length) return res.status(400).json({ mensagem: erros[0] });
    const produto = await Produto.create({
      nome: dados.nome.trim(), preco: dados.preco, descricao: (dados.descricao || '').trim(),
      categoria: (dados.categoria || 'Outros').trim(), foto: dados.foto.trim(),
      status: dados.status || 'disponivel'
    });
    res.status(201).json({ sucesso: true, mensagem: 'Produto cadastrado!', dados: produto });
  } catch (e) { next(e); }
};
exports.atualizar = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ mensagem: 'ID inválido.' });
    const dados = { ...req.body };
    if (dados.fotoArquivo) dados.foto = await salvarFoto(dados.fotoArquivo);
    delete dados.fotoArquivo;
    const erros = validar(dados, true);
    if (erros.length) return res.status(400).json({ mensagem: erros[0] });
    if (dados.nome !== undefined) dados.nome = dados.nome.trim();
    if (dados.foto !== undefined) dados.foto = dados.foto.trim();
    if (dados.descricao !== undefined) dados.descricao = dados.descricao.trim();
    if (dados.categoria !== undefined) dados.categoria = dados.categoria.trim();
    const produto = await Produto.findByIdAndUpdate(req.params.id, dados, { new: true, runValidators: true });
    if (!produto) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    res.json({ sucesso: true, mensagem: 'Produto atualizado!', dados: produto });
  } catch (e) { next(e); }
};
exports.excluir = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ mensagem: 'ID inválido.' });
    const produto = await Produto.findByIdAndDelete(req.params.id);
    if (!produto) return res.status(404).json({ mensagem: 'Produto não encontrado.' });
    res.json({ sucesso: true, mensagem: 'Produto excluído.' });
  } catch (e) { next(e); }
};
