# 🚀 SETUP DO BANCO DE DADOS - GUIA RÁPIDO

> ⚠️ **IMPORTANTE**: Você precisa configurar o banco de dados ANTES de rodar as migrations e a aplicação!

---

## ⭐ OPÇÃO RECOMENDADA: Docker Compose (Mais Fácil)

### Pré-requisitos
- Docker e Docker Compose instalados
- Se não tem, baixe em: https://www.docker.com/products/docker-desktop

### Passo 1: Iniciar o banco de dados

```bash
# Na raiz do projeto (/pousar)
docker-compose up -d

# Verifica se está rodando
docker-compose ps
# Esperado: Status "Up"
```

### Passo 2: Verificar conexão

```bash
# Teste de conexão
psql -U postgres -d pousar_db -h localhost -p 5433 -c "SELECT NOW();"
# Senha quando pedido: admin
```

Se não tem `psql` instalado, não se preocupe. Vá para o Passo 3.

### Passo 3: Rodar as migrations

```bash
# Backend/.env já está configurado com Docker Compose!
cd backend
npx prisma migrate dev --name init
# Selecione "y" quando pedido

cd ..
```

### ✅ Pronto! Banco está configurado com Docker

---

## 📋 OPÇÃO 2: PostgreSQL Local (Sem Docker)

### Passo 1: Instalar PostgreSQL

**macOS (com Homebrew):**
```bash
brew install postgresql@16
brew services start postgresql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
- Baixe em: https://www.postgresql.org/download/windows/
- Instale normalmente

### Passo 2: Criar usuário e banco

```bash
# Acesse o PostgreSQL
psql -U postgres

# Dentro do psql, execute:
CREATE USER pousar_user WITH PASSWORD 'pousar_password';
CREATE DATABASE pousar_db OWNER pousar_user;

# Saia
\q
```

### Passo 3: Atualizar backend/.env

Edite `backend/.env`:

```env
DATABASE_URL="postgresql://pousar_user:pousar_password@localhost:5432/pousar_db"
JWT_SECRET="sua_chave_secreta_super_segura_aqui_mudar_em_producao_12345"
NODE_ENV="development"
PORT=3001
```

### Passo 4: Rodar as migrations

```bash
cd backend
npx prisma migrate dev --name init
cd ..
```

### ✅ Pronto! Banco está configurado local

---

## 🔍 VERIFICAR SE ESTÁ FUNCIONANDO

### 1. Testar com Prisma Studio (Visual)

```bash
cd backend
npx prisma studio

# Abre http://localhost:5555 com interface visual
```

### 2. Testar com curl (API)

```bash
# Teste de saúde do backend
curl http://localhost:3001/api/health

# Esperado: Resposta 200 OK (se backend estiver rodando)
```

---

## ⚠️ TROUBLESHOOTING

### Erro: "connect ECONNREFUSED"

**Com Docker:**
```bash
docker-compose ps  # Verifica se está rodando
docker-compose up -d  # Inicia se não estiver
```

**Local:**
```bash
# Verifica se PostgreSQL está rodando
psql -U postgres -c "SELECT NOW();"
```

### Erro: "password authentication failed"

**Docker:** A senha é `admin`
```bash
psql -U postgres -d pousar_db -h localhost -p 5433 -W
# Senha: admin
```

**Local:** Verifique as credenciais em `backend/.env`

### Erro: "database does not exist"

Você não rodou as migrations. Execute:
```bash
cd backend
npx prisma migrate dev --name init
cd ..
```

---

## 📊 CONFIGURAÇÕES PADRÃO

### Docker Compose
- Host: localhost
- Porta: 5433 (externo), 5432 (interno)
- Usuário: postgres
- Senha: admin
- Banco: pousar_db

### PostgreSQL Local
- Host: localhost
- Porta: 5432
- Usuário: pousar_user
- Senha: pousar_password
- Banco: pousar_db

---

## ✅ CHECKLIST

- [ ] Docker Compose instalado OU PostgreSQL instalado
- [ ] Banco de dados criado (Docker: `docker-compose up -d` | Local: criar manualmente)
- [ ] `backend/.env` atualizado com DATABASE_URL correto
- [ ] Migrations rodadas: `cd backend && npx prisma migrate dev --name init`
- [ ] Testado com: `npx prisma studio`

---

## 🚀 PRÓXIMOS PASSOS

Depois de rodar as migrations:

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd front && npm run dev

# Acesse
# Frontend: http://localhost:5173
# Backend: http://localhost:3001/api/health
```

---

**Status:** ✅ Pronto quando você seguir um dos caminhos acima!
