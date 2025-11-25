# 🗄️ BANCO DE DADOS - REFERÊNCIA RÁPIDA

## ⭐ RECOMENDADO: Setup Automático

```bash
bash db-setup.sh
```

Isso faz tudo automaticamente! ✨

---

## 🐳 Docker Compose (Manual)

```bash
# Iniciar
docker-compose up -d

# Status
docker-compose ps

# Conectar ao PostgreSQL
psql -U postgres -d pousar_db -h localhost -p 5433
# Senha: admin

# Migrations
cd backend && npx prisma migrate dev --name init

# Visualizar banco
npx prisma studio

# Parar
docker-compose down
```

---

## 💻 PostgreSQL Local

```bash
# Instalar
# macOS: brew install postgresql@16
# Linux: sudo apt-get install postgresql
# Windows: https://www.postgresql.org/download/windows/

# Iniciar
brew services start postgresql  # macOS
sudo systemctl start postgresql # Linux

# Criar banco
psql -U postgres
CREATE USER pousar_user WITH PASSWORD 'pousar_password';
CREATE DATABASE pousar_db OWNER pousar_user;
\q

# Atualizar backend/.env
DATABASE_URL="postgresql://pousar_user:pousar_password@localhost:5432/pousar_db"

# Migrations
cd backend && npx prisma migrate dev --name init
```

---

## 🔍 Verificar Funcionamento

```bash
# Prisma Studio (interface visual)
cd backend && npx prisma studio
# http://localhost:5555

# Direct SQL query
psql -U postgres -d pousar_db -h localhost -p 5433 -c "SELECT * FROM viajante;"
# Senha: admin

# Test API health
curl http://localhost:3001/api/health
```

---

## 🛠️ Troubleshooting Rápido

| Erro | Solução |
|------|---------|
| "Connection refused" | `docker-compose up -d` (Docker) ou PostgreSQL local não iniciado |
| "Password auth failed" | Verifique credenciais em `backend/.env` |
| "Database not exist" | Rode migrations: `cd backend && npx prisma migrate dev --name init` |
| "Port already in use" | `docker-compose down` e tente novamente |

---

## 📊 Credenciais Padrão

| Item | Valor |
|------|-------|
| Host | localhost |
| Porta (Docker) | 5433 |
| Porta (Local) | 5432 |
| Usuário | postgres (Docker) / pousar_user (Local) |
| Senha | admin (Docker) / pousar_password (Local) |
| Banco | pousar_db |

---

## 📚 Arquivos Relacionados

- `DATABASE_INIT.md` - Guia detalhado com 2 opções
- `DATABASE_SETUP.md` - Troubleshooting completo
- `db-setup.sh` - Script automático
- `backend/.env` - Configuração (DATABASE_URL)
- `docker-compose.yml` - Configuração Docker

---

**Status:** ✅ Pronto para usar!
