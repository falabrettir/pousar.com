# 🚀 Guia de Continuação Rápida

## Onde Você Parou

✅ **O que foi feito:**
- Backend Express com autenticação JWT completa
- Frontend integrado com API real (não mais mock)
- Banco de dados Prisma configurado
- Documentação e scripts de setup
- **Ambos projetos compilando sem erros**

⏳ **Próximo passo imediato:**
- Rodar migrations do Prisma
- Testar autenticação end-to-end
- Criar endpoints de voos

---

## 🔧 Iniciar Desenvolvimento (5 minutos)

### 1. Setup completo automático
```bash
cd /home/falabretti/code/pousar/pousar
bash setup.sh
```

### 2. Ou manualmente:

**Terminal 1 - Backend:**
```bash
cd backend
npx prisma migrate dev --name init  # Primeira vez apenas
npm run dev
# Esperado: "Server running on http://localhost:3001"
```

**Terminal 2 - Frontend:**
```bash
cd front
npm run dev
# Esperado: "VITE v7.1.2  ready in 500 ms"
```

### 3. Acessar
- Frontend: http://localhost:5173
- Backend: http://localhost:3001
- Prisma Studio: `cd backend && npx prisma studio`

---

## 🧪 Testar Autenticação (curl)

### Criar usuário (cadastro)
```bash
curl -X POST http://localhost:3001/api/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "cpf": "12345678901",
    "nomeCompleto": "João Silva",
    "dataNascimento": "1990-01-01",
    "email": "joao@example.com",
    "telefone": "11999999999",
    "endereco": "Rua das Flores, 123",
    "senha": "senha123"
  }'
```

### Fazer login
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "senha": "senha123"
  }'

# Resultado esperado:
# {
#   "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
#   "user": {
#     "id": "uuid-aqui",
#     "email": "joao@example.com",
#     "nomeCompleto": "João Silva"
#   }
# }
```

### Verificar perfil (com token)
```bash
TOKEN="seu_token_aqui"
curl -X GET http://localhost:3001/api/auth/perfil \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📁 Estrutura de Arquivos Importante

```
/pousar
├── README.md              ← Leia isto primeiro
├── SETUP.md               ← Instruções detalhadas
├── CHECKLIST.md           ← Este arquivo!
├── setup.sh               ← Script de setup automático
├── package.json           ← Workspaces configurado
│
├── backend/
│   ├── src/
│   │   ├── index.ts       ← Servidor Express
│   │   ├── types/         ← Interfaces TypeScript
│   │   ├── middleware/    ← JWT auth
│   │   ├── controllers/   ← Lógica da app
│   │   └── routes/        ← Endpoints
│   ├── prisma/
│   │   └── schema.prisma  ← Banco de dados
│   ├── .env               ← Config (ignore no git)
│   └── package.json
│
└── front/
    ├── src/
    │   ├── App.tsx        ← Rotas principais
    │   ├── main.tsx       ← Entry point
    │   ├── context/       ← Estado global + API
    │   └── components/    ← React components
    ├── .env               ← Config frontend
    └── package.json
```

---

## ⚙️ Variáveis de Ambiente

### Backend (.env)
```
DATABASE_URL="postgresql://user:password@localhost:5432/pousar_db"
JWT_SECRET="sua_chave_secreta_super_segura_aqui"
NODE_ENV="development"
PORT=3001
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001/api
```

---

## 🎯 Tarefas da Próxima Sessão

### Curto Prazo (1-2 horas)
- [ ] Rodar `npx prisma migrate dev --name init`
- [ ] Testar login/cadastro com curl
- [ ] Testar frontend conectando ao backend

### Médio Prazo (2-4 horas)
- [ ] Criar model `Voo` no Prisma
- [ ] Implementar GET /api/flights
- [ ] Criar página de busca funcional
- [ ] Seed com dados de teste

### Longo Prazo (4-8 horas)
- [ ] Endpoints de bookings
- [ ] Página "Minhas Viagens"
- [ ] Testes automatizados
- [ ] Otimizações de performance

---

## 🐛 Troubleshooting

### Erro: "Database connection failed"
```bash
# Verificar se PostgreSQL está rodando
docker-compose up -d  # Ou inicie manualmente

# Verificar DATABASE_URL em .env
```

### Erro: "Cannot find module '@prisma/client'"
```bash
cd backend
npm install
npx prisma generate
```

### Frontend não conecta ao backend
```bash
# Verificar VITE_API_URL em front/.env
# Verificar se backend está rodando
curl http://localhost:3001/api/health
```

### TypeScript errors
```bash
# Limpar cache e recompilar
npm run clean
npm install
npm run build
```

---

## 📚 Documentação

- **README.md** - Visão geral do projeto
- **SETUP.md** - Guia de instalação detalhado
- **backend/README.md** - Documentação da API
- **CHECKLIST.md** - Progress tracking
- **Este arquivo** - Quick start para continuação

---

## 💡 Dicas

1. **Sempre rodar migrations primeiro:** `npx prisma migrate dev`
2. **Prisma Studio é seu amigo:** `npx prisma studio` para ver dados
3. **Use Insomnia/Postman** para testar API (ou curl)
4. **Verificar logs:** Frontend console + Backend terminal
5. **Git branches:** Criar branch para cada feature
   ```bash
   git checkout -b feature/flights-search
   ```

---

## 🔐 Segurança Checklist

- [x] Bcryptjs configurado (10 salt rounds)
- [x] JWT com expiração (7 dias)
- [x] CORS habilitado
- [ ] Rate limiting (TODO)
- [ ] Input validation (TODO - usar Zod/Yup)
- [ ] HTTPS em produção (TODO)
- [ ] Variáveis sensíveis em .env (não no git)

---

## 📞 Comandos Rápidos

```bash
# Build
npm run build

# Development (ambos projetos)
npm run dev

# Backend apenas
npm run dev:backend

# Frontend apenas
npm run dev:frontend

# Ver prisma studio
cd backend && npx prisma studio

# Limpar tudo
npm run clean

# Reinstalar deps
npm install
```

---

## ✨ Estado Atual

**Backend:** ✅ Pronto - 0 erros TypeScript
**Frontend:** ✅ Pronto - 0 erros TypeScript  
**Database:** ⏳ Pendente - Migrations não rodadas
**Autenticação:** ✅ Implementada - JWT + bcryptjs
**Documentação:** ✅ Completa - README, SETUP, guias

---

**Última atualização:** Após merge conflict fix
**Status:** Pronto para testes e novos endpoints
**Próximo:** Rodar migrations e testar auth
