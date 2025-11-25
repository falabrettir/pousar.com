# 🎯 GUIA PARA APRESENTAÇÃO DO PROJETO POUSAR

## Status do Projeto ✅

**Tudo pronto para apresentação!** Backend, Frontend e Banco de Dados totalmente funcionais com setup automático.

---

## 📋 PRÉ-REQUISITOS (Computador de Apresentação)

Antes de apresentar, certifique-se que o computador tem:

- ✅ Docker Desktop instalado
- ✅ Node.js 18+ instalado (`node --version`)
- ✅ Conexão com internet (para primeiro clone)
- ✅ ~2GB de espaço em disco (Docker image do PostgreSQL)

**Verificar instalações:**
```bash
docker --version        # Docker version 20+
docker-compose --version
node --version         # v18+
npm --version
```

---

## 🚀 SETUP RÁPIDO (5 minutos)

### 1️⃣ Clone o Repositório
```bash
git clone https://github.com/falabrettir/pousar.com.git
cd pousar.com
```

### 2️⃣ Execute o Setup Automático
```bash
bash db-setup.sh
```

**Vai:**
- Iniciar PostgreSQL em Docker
- Criar arquivo `.env`
- Instalar dependências
- Configurar banco de dados
- Aplicar migrations

⏱️ **Tempo:** 2-3 minutos (primeira vez)

---

## 💻 INICIAR SERVIÇOS

**Abra 3 terminais diferentes:**

### Terminal 1 - Backend API
```bash
bash start-backend.sh
```
✅ Esperado: `[servidor]: API do Pousar.com rodando em http://localhost:3001`

### Terminal 2 - Frontend
```bash
bash start-frontend.sh
```
✅ Esperado: `Local: http://localhost:5173/`

### Terminal 3 - Monitorar (Opcional)
```bash
docker-compose ps
```
✅ Esperado: Container `pousar-db` em "Up"

---

## 🌐 ACESSAR A APLICAÇÃO

Abra no navegador: **http://localhost:5173**

---

## ✨ FLUXO DE DEMONSTRAÇÃO RECOMENDADO

### 1. **Mostrar Interface**
- Home page com busca de voos
- Explicar design clean e responsivo

### 2. **Testar Cadastro**
- Clique em "Registre-se"
- Preencha: Email, Senha
- Confirme cadastro

### 3. **Testar Login**
- Faça login com credenciais criadas
- Mostre que o header muda (nome do usuário aparece)

### 4. **Explorar Dashboard**
- Veja passagens disponíveis (mock data)
- Explique estrutura de dados

### 5. **Visualizar Banco de Dados (Opcional)**
Em novo terminal:
```bash
cd backend
export DATABASE_URL="postgresql://postgres:admin@localhost:5433/pousar_db"
npx prisma studio
```
Acesse: **http://localhost:5555**
- Mostre tabelas `Viajante` e `Passagem`
- Explique relacionamentos

---

## 📱 TECNOLOGIAS A MENCIONAR

**Frontend:**
- React 19.1.1 com TypeScript
- Vite 7.1.2 para build ultrarrápido
- TailwindCSS 4.1.17 para design
- React Router 7.9.6 para navegação
- localStorage para tokens JWT

**Backend:**
- Express 4.18.2 com TypeScript
- Prisma 6.19.0 como ORM
- PostgreSQL 14 como banco
- JWT para autenticação
- Bcryptjs para hash de senhas

**Infraestrutura:**
- Docker Compose para orquestração
- Migrations automáticas do Prisma
- Scripts bash para automação

---

## 🔧 TROUBLESHOOTING RÁPIDO

### ❌ Porta 5173 em uso?
Frontend automaticamente usa 5174, 5175, etc. Procure a mensagem:
```
Local: http://localhost:5174/
```

### ❌ Backend não inicia?
```bash
# Verificar se banco está rodando
docker-compose ps

# Se não estiver:
docker-compose up -d db
```

### ❌ Erro no setup?
```bash
# Limpar tudo e começar do zero
bash docker-clean.sh
bash db-setup.sh
```

### ❌ Porta 3001 em uso?
Edite `backend/.env`:
```env
PORT=3002  # Mude para porta disponível
```

---

## 🎨 DICAS DE APRESENTAÇÃO

✅ **Prepare em casa:**
- Teste o setup completo antes
- Tenha os 3 terminais abertos
- Pratique o fluxo de cadastro/login

✅ **Na apresentação:**
- Mostre primeiro a interface (design)
- Depois teste funcionalidades (cadastro/login)
- Finalmente, explique arquitetura técnica

✅ **Se algo der errado:**
- Tenha este documento à mão
- Docker logs: `docker-compose logs db`
- Backend logs: Ver no terminal onde rodou

---

## 📊 ARQUITETURA DO SISTEMA

```
┌─────────────────────────────────────────────┐
│                FRONTEND (React)             │
│  http://localhost:5173                      │
│  - Home, Login, Dashboard                   │
│  - Autenticação com JWT                     │
│  - localStorage para tokens                 │
└────────────┬─────────────────────────────────┘
             │ HTTP/REST
             ▼
┌─────────────────────────────────────────────┐
│            BACKEND (Express)                │
│  http://localhost:3001                      │
│  - API /auth (login, cadastro)              │
│  - API /flights (voos e passagens)          │
│  - Validação e autenticação                 │
└────────────┬─────────────────────────────────┘
             │ SQL
             ▼
┌─────────────────────────────────────────────┐
│          DATABASE (PostgreSQL)              │
│  localhost:5433                             │
│  - Tabela: Viajante (usuários)              │
│  - Tabela: Passagem (voos/reservas)         │
└─────────────────────────────────────────────┘
```

---

## ✅ CHECKLIST PRÉ-APRESENTAÇÃO

- [ ] Testou setup completo (`bash db-setup.sh`)
- [ ] Backend inicia sem erros (`bash start-backend.sh`)
- [ ] Frontend carrega (`bash start-frontend.sh`)
- [ ] Consegue fazer cadastro
- [ ] Consegue fazer login
- [ ] Vê nome do usuário no header
- [ ] Docker está rodando (`docker-compose ps`)
- [ ] Conhece credenciais do banco (vê em `QUICK_START.md`)
- [ ] Tem este documento à mão
- [ ] Verificou internet no local da apresentação

---

## 🎬 TIMING SUGERIDO

| Etapa | Tempo |
|-------|-------|
| Explicação e setup | 5 min |
| Demo interface | 3 min |
| Cadastro | 2 min |
| Login | 2 min |
| Explorar dashboard | 2 min |
| Ver banco (Prisma Studio) | 2 min |
| Explicar arquitetura | 3 min |
| Perguntas | 5 min |
| **Total** | **~24 min** |

---

## 🚀 BOA SORTE NA APRESENTAÇÃO!

O projeto está pronto. Você tem um sistema funcional, bem arquitetado e totalmente automatizado.

**Contatos rápidos:**
- 📖 Documentação: Ver arquivos `.md` na raiz
- 🔍 Se precisar debugar: Verifique `docker-compose.yml`
- 💾 Se banco pedir reset: `bash docker-clean.sh && bash db-setup.sh`

**Você preparado, projeto preparado, apresentação será sucesso!** ✨

---

Última atualização: 2025-11-24 22:50 UTC
