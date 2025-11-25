# Backend Pousar.com - API de Autenticação

## 📋 Descrição

Backend Node.js com Express e TypeScript para o projeto Pousar.com - Sistema de reserva de passagens aéreas.

## 🚀 Tecnologias

- **Express.js** - Framework web
- **TypeScript** - Tipagem estática
- **Prisma ORM** - ORM para PostgreSQL
- **JWT** - Autenticação
- **bcryptjs** - Hash de senhas
- **PostgreSQL** - Banco de dados

## 📦 Instalação

```bash
cd backend
npm install
```

## 🔧 Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do backend:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/pousar_db"
JWT_SECRET="sua_chave_secreta_super_segura_aqui_mudar_em_producao"
NODE_ENV="development"
PORT=3001
```

### Setup do Banco de Dados

```bash
# Executar migrations do Prisma
npx prisma migrate dev --name init

# Gerar Prisma Client
npx prisma generate
```

## 🏃 Executar

### Desenvolvimento
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Produção
```bash
npm run start
```

## 📡 Endpoints

### Autenticação

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "joao.silva@email.com",
  "senha": "123456"
}

Response: 200
{
  "token": "eyJhbGc...",
  "usuario": {
    "id": "...",
    "email": "joao.silva@email.com",
    "nomeCompleto": "João Silva",
    ...
  }
}
```

#### Cadastro
```
POST /api/auth/cadastro
Content-Type: application/json

{
  "cpf": "12345678901",
  "nomeCompleto": "João Silva Santos",
  "dataNascimento": "1995-05-15",
  "email": "joao.silva@email.com",
  "telefone": "(11)98765-4321",
  "endereco": "Rua das Flores, 123",
  "senha": "123456"
}

Response: 201
(mesmo formato do login)
```

#### Perfil (Protegido)
```
GET /api/auth/perfil
Authorization: Bearer <token>

Response: 200
{
  "id": "...",
  "email": "joao.silva@email.com",
  "nomeCompleto": "João Silva",
  ...
}
```

## 🗄️ Schema do Banco

### Tabela: viajantes
- `id` - UUID primária
- `cpf` - String única
- `nomeCompleto` - String
- `dataNascimento` - String (YYYY-MM-DD)
- `email` - String única
- `telefone` - String
- `endereco` - String
- `senha` - String (hash bcrypt)
- `dataCadastro` - DateTime
- `updatedAt` - DateTime

### Tabela: passagens
- `id` - UUID primária
- `vooId` - String
- `viajantId` - FK para viajantes
- `numeroAssento` - String
- `status` - String (Confirmada, Cancelada, CheckInRealizado)
- `dataCompra` - DateTime
- `classeViagem` - String
- `bagagemInclusa` - Boolean
- `precoTotal` - Float

## 🔐 Autenticação

O token JWT é enviado no header `Authorization: Bearer <token>` e válido por 7 dias.

## 📝 Estrutura do Projeto

```
backend/
├── src/
│   ├── controllers/
│   │   └── authController.ts
│   ├── middleware/
│   │   └── auth.ts
│   ├── routes/
│   │   └── auth.ts
│   ├── types/
│   │   └── index.ts
│   └── index.ts
├── prisma/
│   └── schema.prisma
├── dist/
├── .env
└── package.json
```

## 🤝 Próximos Passos

- [ ] Integrar com frontend (CORS configurado)
- [ ] Adicionar validação de entrada
- [ ] Implementar rate limiting
- [ ] Adicionar logs estruturados
- [ ] Deploy em produção
