#!/bin/bash

# Script para setup completo do banco de dados e aplicação
# Uso: bash db-setup.sh

set -e

echo "🚀 Setup Completo do Pousar.com com Banco de Dados"
echo ""

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

# ============================================================================
# VERIFICAR PRÉ-REQUISITOS
# ============================================================================
echo -e "${BLUE}📋 Verificando pré-requisitos...${NC}"
echo ""

# Verificar Docker
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker não encontrado!${NC}"
    echo "   Instale em: https://www.docker.com/products/docker-desktop"
    exit 1
fi
echo -e "${GREEN}✓ Docker encontrado${NC}"

# Verificar Docker Compose
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose não encontrado!${NC}"
    echo "   Instale em: https://docs.docker.com/compose/install/"
    exit 1
fi
echo -e "${GREEN}✓ Docker Compose encontrado${NC}"

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js não encontrado!${NC}"
    echo "   Instale em: https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js encontrado ($(node -v))${NC}"
echo ""

# ============================================================================
# INICIAR DOCKER COMPOSE
# ============================================================================
echo -e "${BLUE}🐳 Iniciando Docker Compose...${NC}"
echo ""

# Parar containers anteriores se existirem
if docker-compose ps | grep -q "pousar"; then
    echo "Parando containers anteriores..."
    docker-compose down
fi

# Iniciar novo (apenas banco de dados)
echo "Iniciando banco de dados PostgreSQL..."
docker-compose up -d db

# Aguardar banco estar pronto
echo "Aguardando PostgreSQL inicializar (pode levar alguns segundos)..."
sleep 8

echo -e "${GREEN}✓ Banco de dados iniciado!${NC}"
echo ""

# ============================================================================
# VERIFICAR CONEXÃO
# ============================================================================
echo -e "${BLUE}🔗 Testando conexão com banco de dados...${NC}"
echo ""

# Tenta conectar
if docker exec pousar-db psql -U postgres -d pousar_db -c "SELECT NOW();" > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Conexão com banco de dados OK!${NC}"
else
    echo -e "${RED}❌ Não foi possível conectar ao banco de dados!${NC}"
    echo "   Tente: docker-compose logs db"
    exit 1
fi
echo ""

# ============================================================================
# EXECUTAR MIGRATIONS
# ============================================================================
# EXECUTAR MIGRATIONS
# ============================================================================
echo -e "${BLUE}📊 Rodando Prisma Migrations...${NC}"
echo ""

cd backend

# Criar .env se não existir
if [ ! -f ".env" ]; then
    echo "Criando arquivo .env..."
    cat > .env << 'EOF'
# Banco de Dados
DATABASE_URL="postgresql://postgres:admin@localhost:5433/pousar_db"

# Segurança
JWT_SECRET="sua_chave_secreta_super_segura_aqui_mudar_em_producao_12345"

# Configuração
NODE_ENV="development"
PORT=3001
EOF
    echo "✓ .env criado com sucesso"
fi

# Verificar se node_modules existe
if [ ! -d "node_modules" ]; then
    echo "Instalando dependências do backend..."
    npm install
fi

# Exportar variáveis de ambiente do .env
export DATABASE_URL="postgresql://postgres:admin@localhost:5433/pousar_db"
export JWT_SECRET="sua_chave_secreta_super_segura_aqui_mudar_em_producao_12345"
export NODE_ENV="development"
export PORT=3001

# Gerar Prisma Client
echo "Gerando Prisma Client..."
npx prisma generate

# Criar index.ts para re-exportar PrismaClient
echo "export * from './client'" > src/generated/prisma/index.ts

# Executar migrations
echo "Executando migrations..."
npx prisma migrate dev --name init --skip-generate

cd ..

echo -e "${GREEN}✓ Migrations executadas com sucesso!${NC}"
echo ""

# ============================================================================
# RESUMO FINAL
# ============================================================================
echo -e "${GREEN}✅ Setup completo!${NC}"
echo ""
echo -e "${BLUE}📍 Informações do Banco de Dados:${NC}"
echo "   Host: localhost"
echo "   Porta: 5433"
echo "   Usuário: postgres"
echo "   Senha: admin"
echo "   Banco: pousar_db"
echo ""
echo -e "${BLUE}🚀 Para iniciar a aplicação:${NC}"
echo ""
echo "   Terminal 1 - Backend:"
echo "   cd backend && npm run dev"
echo ""
echo "   Terminal 2 - Frontend:"
echo "   cd front && npm run dev"
echo ""
echo -e "${BLUE}🌐 Acessar:${NC}"
echo "   Frontend: http://localhost:5173"
echo "   Backend: http://localhost:3001"
echo "   Prisma Studio: cd backend && npx prisma studio"
echo ""
echo -e "${BLUE}🛑 Para parar tudo:${NC}"
echo "   docker-compose down"
echo ""
echo -e "${GREEN}✨ Bom desenvolvimento!${NC}"
