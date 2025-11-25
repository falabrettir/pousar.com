# 🚀 Teste de Setup do Projeto Pousar

Instruções para testar se o projeto funciona do zero em outro computador.

## Pré-requisitos

- Docker e Docker Compose instalados
- Node.js 18+ instalado
- Git instalado

## Procedimento de Teste

### 1. Clone o repositório

```bash
git clone https://github.com/falabrettir/pousar.com.git
cd pousar.com
```

### 2. Execute o setup automático

```bash
bash db-setup.sh
```

**O script fará:**
- ✅ Verificar Docker, Docker Compose e Node.js
- ✅ Iniciar PostgreSQL em Docker na porta 5433
- ✅ Criar arquivo `.env` do backend
- ✅ Instalar dependências
- ✅ Gerar Prisma Client
- ✅ Executar migrations no banco de dados

### 3. Em um novo terminal, inicie o Backend

```bash
bash start-backend.sh
```

**Esperado:**
```
🚀 Iniciando Backend...
📍 http://localhost:3001

[servidor]: API do Pousar.com rodando em http://localhost:3001
```

### 4. Em outro terminal, inicie o Frontend

```bash
bash start-frontend.sh
```

**Esperado:**
```
🚀 Iniciando Frontend...
📍 http://localhost:5173

  VITE v7.1.5  ready in 210 ms

  ➜  Local:   http://localhost:5173/
```

### 5. Teste a aplicação

Abra o navegador em: **http://localhost:5173**

Teste os endpoints:
- 📝 **Cadastro**: Registre um novo usuário
- 🔑 **Login**: Faça login com o usuário criado
- 🎫 **Dashboard**: Veja passagens aéreas (após login)

## Verificação de Conexão com Banco

Se quiser verificar que o banco está funcionando, em outro terminal:

```bash
cd backend

# Com DATABASE_URL carregada
export DATABASE_URL="postgresql://postgres:admin@localhost:5433/pousar_db"

# Abrir Prisma Studio
npx prisma studio
```

Acesse: **http://localhost:5555** para visualizar/editar dados do banco.

## Troubleshooting

### Porta 5173 já está em uso?

Se a porta 5173 estiver em uso, o Vite automaticamente usará 5174, 5175, etc. Procure a mensagem:
```
Local: http://localhost:5174/
```

### Erro no db-setup.sh?

Se houver erro com Docker, tente:

```bash
bash docker-clean.sh
bash db-setup.sh
```

### Backend não inicia?

Verifique se o banco está rodando:

```bash
docker-compose ps
```

Se não estiver "Up", inicie:

```bash
docker-compose up -d db
```

## Credenciais do Banco (para referência)

```
Host:     localhost
Porta:    5433
Usuário:  postgres
Senha:    admin
Banco:    pousar_db
```

## Status

✅ Scripts testados e funcionando
✅ Setup automático do banco
✅ Prisma migrations aplicadas
✅ Backend e Frontend prontos
✅ Pronto para apresentação!

---

**Tempo estimado de setup:** ~2-3 minutos (primeira vez, download de imagens Docker)
