# LAISA Desapegos — versão adaptada

Projeto adaptado a partir do sistema Apple enviado. A interface agora é um catálogo de desapegos e a API trabalha com produtos.

## Banco de dados
Configure `MONGODB_URI` no arquivo `.env` apontando para o banco `isa_desapegos`, por exemplo:
`MONGODB_URI=mongodb+srv://USUARIO:SENHA@SEU-CLUSTER/isa_desapegos?retryWrites=true&w=majority`

A coleção utilizada pelo model é `produtos`. O model antigo `Aparelho` e a coleção anterior não são apagados por esta adaptação.

## Executar localmente
1. Entre em `backend`.
2. Execute `npm install`.
3. Crie o arquivo `.env` dentro de `backend` (ou na pasta principal do projeto) com `MONGODB_URI=...` e `PORT=3000`. O servidor procura nos dois locais.
4. Execute `npm start`.
5. Abra `http://localhost:3000`.

## WhatsApp
Edite `backend/public/js/script.js` e informe o número comercial em `WHATSAPP_NUMBER`, com código do país e DDD, apenas números.

## API
- `GET /api/produtos`
- `GET /api/produtos/:id`
- `POST /api/produtos`
- `PUT /api/produtos/:id`
- `DELETE /api/produtos/:id`

Campos: `nome`, `preco`, `descricao`, `categoria`, `foto`, `status` (`disponivel` ou `vendido`).

## Atenção antes de compartilhar o link
Esta versão é uma base funcional para testar localmente. As rotas de cadastro, edição e exclusão ainda não possuem autenticação administrativa no servidor. Portanto, não publique/compartilhe a versão em produção antes de adicionar autenticação no backend e configurar o número correto do WhatsApp.
