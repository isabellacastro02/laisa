# Acesso administrativo

No arquivo `backend/.env`, adicione ou ajuste:

```env
ADMIN_PASSWORD=isabella0204
```

Mantenha também sua variável `MONGODB_URI` já configurada. Reinicie o servidor após salvar. O botão Área administrativa solicitará a senha. As operações de criar, editar e excluir produtos são protegidas no backend.

Por segurança, `isabella123` é uma senha simples: use-a apenas para teste local e troque por uma senha longa e exclusiva antes de publicar o site. Não envie o arquivo `.env` para o GitHub.
