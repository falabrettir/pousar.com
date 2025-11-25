# 🚀 Setup do Projeto Pousar.com

## Pré-requisitos

- Node.js 18+
- PostgreSQL 14+
- npm ou yarn

## 📋 Passo a Passo

### 1. Setup do Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
# Editar o arquivo .env com suas credenciais do PostgreSQL:
# DATABASE_URL="postgresql://user:password@localhost:5432/pousar_db"

# Criar banco de dados
npx prisma migrate dev --name init

# Iniciar o servidor em desenvolvimento
npm run dev
# Backend rodará em http://localhost:3001
```

### 2. Setup do Frontend

```bash
cd front

# Instalar dependências
npm install

# O arquivo .env já está configurado para:
# VITE_API_URL=http://localhost:3001/api

# Iniciar o servidor de desenvolvimento
npm run dev
# Frontend rodará em http://localhost:5173
```

### 3. Testar a Integração

#### Criar conta de teste

```bash
curl -X POST http://localhost:3001/api/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "cpf": "12345678901",
    "nomeCompleto": "João Silva",
    "dataNascimento": "1995-05-15",
    "email": "joao@test.com",
    "telefone": "(11)98765-4321",
    "endereco": "Rua Test, 123",
    "senha": "123456"
  }'
```

#### Fazer login

```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@test.com",
    "senha": "123456"
  }'
```

## 📦 Estrutura do Projeto

```
pousar/
├── backend/              # API Node.js + Express + Prisma
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── types/
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env
│   └── package.json
│
├── front/               # React + TypeScript + Vite
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── context/
│   │   ├── types/
│   │   └── App.tsx
│   ├── .env
│   └── package.json
│
└── docker-compose.yml   # Orquestração de containers
```

## 🔧 Variáveis de Ambiente

### Backend (.env)

```env
DATABASE_URL="postgresql://user:password@localhost:5432/pousar_db"
JWT_SECRET="sua_chave_secreta_super_segura_aqui"
NODE_ENV="development"
PORT=3001
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3001/api
```

## 🐳 Com Docker Compose

Se preferir usar Docker:

```bash
# Iniciar todos os serviços
docker-compose up -d

# Logs
docker-compose logs -f

# Parar
docker-compose down
```

## 🧪 Contas de Teste

```
Email: joao.silva@email.com
Senha: 123456

Email: maria.oliveira@email.com
Senha: 123456
```

## 📡 Endpoints da API

### Autenticação

- `POST /api/auth/login` - Login
- `POST /api/auth/cadastro` - Cadastro
- `GET /api/auth/perfil` - Perfil (protegido)

### Health Check

- `GET /api/health` - Status da API

## 🛠️ Build para Produção

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd front
npm run build
# Arquivos de build estarão em front/dist/
```

## 💡 Troubleshooting

### Porta 3001 já em uso
```bash
# Encontrar processo na porta
lsof -i :3001

# Matar processo
kill -9 <PID>
```

### Erro de conexão com banco de dados
- Verificar se PostgreSQL está rodando
- Verificar DATABASE_URL no .env
- Rodar migrations: `npx prisma migrate dev`

### CORS error
- Verificar se backend está em `http://localhost:3001`
- Verificar se frontend está em `http://localhost:5173`
- CORS já está configurado para ambos

## 📚 Próximos Passos

- [ ] Implementar endpoints de voos
- [ ] Implementar endpoints de passagens
- [ ] Implementar sistema de pagamento
- [ ] Adicionar validação mais rigorosa
- [ ] Deploy em produção
