# 🗄️ Guia de Configuração do Banco de Dados

## PostgreSQL Setup

### Opção 1: PostgreSQL Local (Linux/Mac)

#### Instalação

```bash
# Mac (com Homebrew)
brew install postgresql@16

# Linux (Ubuntu/Debian)
sudo apt-get install postgresql postgresql-contrib

# Iniciar PostgreSQL
brew services start postgresql  # Mac
sudo systemctl start postgresql # Linux
```

#### Criar usuário e banco

```bash
# Conectar ao PostgreSQL
psql postgres

# Dentro do psql, execute:
CREATE USER pousar_user WITH PASSWORD 'pousar_password';
CREATE DATABASE pousar_db OWNER pousar_user;

# Saír
\q
```

#### Verificar conexão

```bash
psql -U pousar_user -d pousar_db -h localhost
# Se conectar, está funcionando!
```

---

### Opção 2: PostgreSQL com Docker

#### Criar container

```bash
docker run --name pousar-postgres \
  -e POSTGRES_USER=pousar_user \
  -e POSTGRES_PASSWORD=pousar_password \
  -e POSTGRES_DB=pousar_db \
  -p 5432:5432 \
  -d postgres:16
```

#### DATABASE_URL para Docker

```env
DATABASE_URL="postgresql://pousar_user:pousar_password@localhost:5432/pousar_db"
```

#### Parar container

```bash
docker stop pousar-postgres
docker rm pousar-postgres
```

---

### Opção 3: Docker Compose (Recomendado)

Use o arquivo já existente no projeto:

```bash
# Na raiz do projeto
docker-compose up -d

# DATABASE_URL
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/pousar_db"
```

---

## 🔧 Configurar backend/.env

### 1. Localizar arquivo

```bash
cd backend
cat .env
```

### 2. Atualizar DATABASE_URL

Edite `backend/.env`:

```env
# Formato padrão
DATABASE_URL="postgresql://pousar_user:pousar_password@localhost:5432/pousar_db"

# Ou com postgres:// (alguns casos)
DATABASE_URL="postgres://pousar_user:pousar_password@localhost:5432/pousar_db"

# Ou para Docker
DATABASE_URL="postgresql://postgres:postgres@postgres:5432/pousar_db"
```

### 3. Validar

```bash
npx prisma db push
# Se passar sem erros, está correto!
```

---

## ⚠️ Troubleshooting

### Erro: "connect ECONNREFUSED 127.0.0.1:5432"

**Solução:** PostgreSQL não está rodando

```bash
# Verificar status
brew services list        # Mac
sudo systemctl status postgresql # Linux

# Iniciar
brew services start postgresql  # Mac
sudo systemctl start postgresql # Linux

# Ou com Docker
docker-compose up -d
```

---

### Erro: "password authentication failed"

**Solução:** Credenciais incorretas

```bash
# Verificar usuário/senha
psql -U pousar_user -d pousar_db -h localhost -W
# Digite a senha quando pedido

# Se não souber, recrie o usuário
psql postgres
DROP USER IF EXISTS pousar_user;
CREATE USER pousar_user WITH PASSWORD 'pousar_password';
GRANT ALL PRIVILEGES ON DATABASE pousar_db TO pousar_user;
\q
```

---

### Erro: "database \"pousar_db\" does not exist"

**Solução:** Banco não foi criado

```bash
psql -U postgres
CREATE DATABASE pousar_db OWNER pousar_user;
\q
```

---

### Erro: "Invalid DATABASE_URL"

**Solução:** Formato da URL incorreto

❌ Errado:
```env
DATABASE_URL=postgresql://pousar_user:pousar_password@localhost:5432/pousar_db
```

✅ Correto (com aspas):
```env
DATABASE_URL="postgresql://pousar_user:pousar_password@localhost:5432/pousar_db"
```

---

### Erro: "permission denied" (Linux)

```bash
# Ubuntu/Debian
sudo -u postgres psql
CREATE USER pousar_user WITH PASSWORD 'pousar_password';
CREATE DATABASE pousar_db OWNER pousar_user;
\q
```

---

## 🚀 Próximos Passos

### 1. Certificar que está funcionando

```bash
cd backend
npx prisma studio
# Abre http://localhost:5555 com interface visual do banco
```

### 2. Rodar migrations

```bash
cd backend
npx prisma migrate dev --name init
# Cria as tabelas no banco
```

### 3. Testar autenticação

```bash
npm run dev

# Em outro terminal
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

---

## 📋 Checklist Final

- [ ] PostgreSQL instalado e rodando
- [ ] Usuário `pousar_user` criado
- [ ] Banco `pousar_db` criado
- [ ] DATABASE_URL atualizado em `backend/.env`
- [ ] Testado com `psql -U pousar_user -d pousar_db`
- [ ] Testado com `npx prisma studio`
- [ ] Migrations rodadas com `npx prisma migrate dev --name init`
- [ ] Backend inicia com `npm run dev` sem erros

---

## 🆘 Suporte

Se ainda tiver problemas:

1. Verifique o arquivo `backend/.env` está correto
2. Confirme que PostgreSQL está rodando
3. Tente usar `postgres://` em vez de `postgresql://`
4. Verifique as credenciais de usuário/senha
5. Consulte logs: `cd backend && npm run dev` (mostra erros em tempo real)

---

**Última atualização:** 2024
**Status:** ✅ Pronto para usar
