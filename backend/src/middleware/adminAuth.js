const crypto = require('crypto');
const tokens = new Set();
function login(req, res) {
  const senha = process.env.ADMIN_PASSWORD;
  if (!senha) return res.status(500).json({ mensagem: 'Configure ADMIN_PASSWORD no arquivo .env.' });
  const enviada = String(req.body.senha || '');
  const a = Buffer.from(enviada); const b = Buffer.from(senha);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(401).json({ mensagem: 'Senha incorreta.' });
  const token = crypto.randomBytes(32).toString('hex'); tokens.add(token);
  res.json({ sucesso: true, token });
}
function proteger(req, res, next) {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
  if (!token || !tokens.has(token)) return res.status(401).json({ mensagem: 'Acesso administrativo não autorizado. Entre novamente.' });
  next();
}
module.exports = { login, proteger };
