# ✈️ Pousar.com - Sistema de Reserva de Passagens Aéreas

Sistema completo de reserva de passagens aéreas com autenticação, busca de voos, seleção de assentos e pagamento.

## 🎯 Características

✅ **Autenticação JWT** - Login e registro seguro com bcryptjs  
✅ **Busca de Voos** - Filtro por rota, data e passageiros  
✅ **Seleção de Assentos** - Mapa visual de assentos  
✅ **Múltiplas Classes** - Econômica, Econômica+, Executiva, Primeira Classe  
✅ **Checkout Integrado** - Simulação de pagamento  
✅ **Histórico de Viagens** - Dashboard com tickets e avaliações  
✅ **API RESTful** - Backend Node.js completo  
✅ **TypeScript** - Type-safe em frontend e backend  

## 🏗️ Arquitetura

```
pousar/
├── backend/          # Node.js + Express + Prisma + PostgreSQL
├── front/            # React + TypeScript + Vite + TailwindCSS
├── SETUP.md          # Guia de instalação
├── setup.sh          # Script de setup automático
└── docker-compose.yml # Orquestração com Docker
```

## 🚀 Quick Start

### Opção 1: Setup Automático (Recomendado)

```bash
# Executar script de setup
bash setup.sh

# Configurar banco de dados
# cd backend
# npx prisma migrate dev --name init

# Em abas diferentes, iniciar os serviços:
# cd backend && npm run dev
# cd front && npm run dev
```

### Opção 2: Setup Manual

**Backend:**
```bash
cd backend
npm install
# Editar .env com credenciais do PostgreSQL
npx prisma migrate dev --name init
npm run dev
# Rodará em http://localhost:3001
```

**Frontend:**
```bash
cd front
npm install
npm run dev
# Rodará em http://localhost:5173
```

### Opção 3: Docker Compose

```bash
docker-compose up -d
# Backend: http://localhost:3001
# PostgreSQL: localhost:5432
```

## 📚 Documentação

- **Backend:** [backend/README.md](./backend/README.md)
- **Setup Detalhado:** [SETUP.md](./SETUP.md)

## 🔐 Autenticação

### Contas de Teste Pré-configuradas

```
Email: joao.silva@email.com
Senha: 123456

Email: maria.oliveira@email.com
Senha: 123456
```

### Endpoints de Autenticação

```
POST   /api/auth/login     - Login
POST   /api/auth/cadastro  - Registro
GET    /api/auth/perfil    - Perfil (protegido)
```

## 🛠️ Tecnologias

### Backend
- **Express.js** - Framework web
- **TypeScript** - Tipagem estática
- **Prisma ORM** - Abstração do banco
- **PostgreSQL** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool (⚡ rápido)
- **TailwindCSS** - Styling
- **React Router** - Navegação
- **Lucide React** - Ícones

## 📋 Fluxo de Usuário

1. **Home** → Buscar voos
2. **Resultados** → Selecionar voo
3. **Detalhes do Voo** → Escolher assento(s)
4. **Dados do Passageiro** → Preencher informações
5. **Checkout** → Simular pagamento
6. **Confirmação** → Ver número de confirmação
7. **Dashboard** → Histórico e avaliações

## 🏃 Comandos Úteis

```bash
# Build para produção
npm run build

# Apenas backend
npm run dev:backend
npm run build:backend

# Apenas frontend
npm run dev:frontend
npm run build:frontend

# Limpar cache
rm -rf node_modules dist
npm install
```

## 📦 Estrutura do Banco de Dados

### Tabela: viajantes
- `id` - UUID
- `cpf` - Única
- `nomeCompleto`
- `dataNascimento`
- `email` - Única
- `telefone`
- `endereco`
- `senha` - Hash bcrypt
- `dataCadastro`

### Tabela: passagens
- `id` - UUID
- `vooId`
- `viajantId` - FK
- `numeroAssento`
- `status` - Confirmada|Cancelada|CheckInRealizado
- `classeViagem`
- `precoTotal`

## 🐛 Troubleshooting

### Erro: "Cannot find module 'cors'"
```bash
cd backend
npm install
```

### Erro: "Port 3001 already in use"
```bash
lsof -i :3001
kill -9 <PID>
```

### Erro: "Database connection refused"
- PostgreSQL está rodando?
- DATABASE_URL correto no .env?
- npx prisma migrate dev executado?

## 🚀 Deploy

### Backend (Vercel/Railway)
```bash
# Configurar DATABASE_URL e JWT_SECRET como env vars
npm run build
npm start
```

### Frontend (Vercel/Netlify)
```bash
npm run build
# Fazer deploy da pasta dist/
```

## 📝 Próximos Passos

- [ ] Integração com gateway de pagamento real
- [ ] Implementar endpoints de voos (GET /api/flights)
- [ ] Implementar endpoints de passagens (GET /api/bookings)
- [ ] Validação mais rigorosa de entrada
- [ ] Rate limiting
- [ ] Logs estruturados
- [ ] Testes unitários
- [ ] CI/CD com GitHub Actions

## 👥 Autores

Desenvolvido com ❤️ para Pousar.com

## 📄 Licença

ISC

---

**Dúvidas?** Consulte o [SETUP.md](./SETUP.md) para mais detalhes.
