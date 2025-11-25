# 🔧 ERRO DOCKER PORTA 5173 - SOLUCIONADO

## ❌ Problema Identificado

Ao rodar `bash db-setup.sh`, havia erro relacionado à porta 5173 porque:

1. **docker-compose.yml tentava buildar frontend**
   - Frontend service estava configurado para build em `./frontend`
   - Mas o diretório correto é `./front` (não existe `./frontend`)
   - Isso causava erro ao tentar construir a imagem

2. **Frontend não deve rodar em Docker**
   - Frontend (React + Vite) deve rodar localmente com `npm run dev`
   - Docker deve executar apenas o Backend e o Banco de Dados
   - Isso permite hot-reload e melhor desenvolvimento

3. **DATABASE_URL tinha placeholder**
   - Estava com `sua-senha-segura` em vez de `admin`
   - Causava erro de conexão do Backend com o Banco

---

## ✅ Solução Implementada

### 1. docker-compose.yml Corrigido

**Removido:**
```yaml
# 2. O Serviço do Cliente (Frontend)
client:
  build: ./frontend  # ❌ Diretório não existe
  container_name: pousar-client
  ports:
    - "5173:5173"
```

**Mantido apenas:**
- `api` (Backend)
- `db` (PostgreSQL)

### 2. DATABASE_URL Corrigido

**Antes:**
```yaml
environment:
  - DATABASE_URL=postgresql://postgres:sua-senha-segura@db:5432/pousar_db
```

**Depois:**
```yaml
environment:
  - DATABASE_URL=postgresql://postgres:admin@db:5432/pousar_db
```

### 3. db-setup.sh Atualizado

- Inicia apenas banco de dados: `docker-compose up -d db`
- Aguarda inicialização: `sleep 8`
- Roda migrations corretamente

---

## 🚀 Como Usar Agora

### Opção 1: Script Automático (Recomendado)

```bash
# Na raiz do projeto
bash db-setup.sh

# Depois em 2 terminais
Terminal 1: cd backend && npm run dev
Terminal 2: cd front && npm run dev

# Acesse
Frontend: http://localhost:5173
Backend: http://localhost:3001
```

### Opção 2: Manual

```bash
# Iniciar apenas banco (porta 5433)
docker-compose up -d db

# Em outro terminal - Backend
cd backend
npm install
npx prisma migrate dev --name init
npm run dev

# Em outro terminal - Frontend
cd front
npm install
npm run dev
```

---

## 📊 Arquitetura Correta

```
┌─────────────────────────────────────────┐
│         Sua Máquina Local               │
├─────────────────────────────────────────┤
│                                         │
│  Frontend (React + Vite)                │
│  http://localhost:5173                  │
│  (rodando com: npm run dev)             │
│                                         │
│  Backend (Express + Node)               │
│  http://localhost:3001                  │
│  (rodando com: npm run dev)             │
│                                         │
│  Docker Container (PostgreSQL)          │
│  localhost:5433 → 5432                  │
│  (rodando com: docker-compose up -d db) │
│                                         │
└─────────────────────────────────────────┘
```

---

## ✅ Verificar se Funcionou

```bash
# Verificar se banco está rodando
docker-compose ps
# Esperado: pousar-db com status "Up"

# Testar conexão
psql -U postgres -d pousar_db -h localhost -p 5433
# Senha: admin

# Visualizar tabelas (Prisma Studio)
cd backend && npx prisma studio
# Abre http://localhost:5555
```

---

## 🔐 Credenciais Atualizadas

| Item | Valor |
|------|-------|
| Host | localhost |
| Porta Externa | 5433 |
| Porta Interna | 5432 |
| Usuário | postgres |
| Senha | admin |
| Banco | pousar_db |

---

## 📝 Arquivos Corrigidos

1. ✅ `docker-compose.yml`
   - Removido serviço `client` (frontend)
   - Corrigido DATABASE_URL com senha correta

2. ✅ `db-setup.sh`
   - Inicia apenas `db` service
   - Aguarda inicialização adequadamente
   - Mensagens mais claras

3. ✅ `backend/.env`
   - DATABASE_URL para Docker Compose

---

## 🎯 Próximos Passos

```bash
# 1. Limpar containers antigos
docker-compose down -v

# 2. Rodar script atualizado
bash db-setup.sh

# 3. Verificar se funcionou
docker-compose ps  # Banco rodando?
psql -U postgres -d pousar_db -h localhost -p 5433  # Conecta?

# 4. Iniciar aplicação
Terminal 1: cd backend && npm run dev
Terminal 2: cd front && npm run dev

# 5. Testar
Frontend: http://localhost:5173
```

---

**Status:** ✅ Corrigido e Pronto Para Usar!

