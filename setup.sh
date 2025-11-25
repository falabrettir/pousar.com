#!/bin/bash

# Script de Setup Automático - Pousar.com

set -e

echo "🚀 Iniciando setup do Pousar.com..."

# Cores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# ============================================================================
# 1. SETUP DO BACKEND
# ============================================================================
echo -e "\n${BLUE}📦 Configurando Backend...${NC}"

cd backend

if [ ! -f .env ]; then
    echo "Criando .env a partir do .env.example..."
    cp .env.example .env
    echo -e "${GREEN}✓ Arquivo .env criado${NC}"
    echo -e "${BLUE}⚠️  ATENÇÃO: Atualize backend/.env com suas credenciais PostgreSQL${NC}"
    echo "   Formatos aceitos:"
    echo "   - postgresql://usuario:senha@localhost:5432/banco"
    echo "   - postgres://usuario:senha@localhost:5432/banco"
    echo ""
else
    echo ".env já existe, usando configuração existente..."
fi

echo "Instalando dependências do backend..."
npm install

echo "Gerando Prisma Client..."
npx prisma generate

echo -e "${GREEN}✓ Backend configurado!${NC}"

cd ..

# ============================================================================
# 2. SETUP DO FRONTEND
# ============================================================================
echo -e "\n${BLUE}🎨 Configurando Frontend...${NC}"

cd front

if [ ! -f .env ]; then
    echo "Criando .env..."
    echo "VITE_API_URL=http://localhost:3001/api" > .env
    echo -e "${GREEN}✓ Arquivo .env criado${NC}"
fi

echo "Instalando dependências do frontend..."
npm install

echo -e "${GREEN}✓ Frontend configurado!${NC}"

cd ..

# ============================================================================
# 3. INSTRUÇÕES FINAIS
# ============================================================================
echo -e "\n${GREEN}✅ Setup concluído!${NC}"

echo -e "\n${BLUE}📋 Próximos passos:${NC}"
echo ""
echo "1. ⚠️  CONFIGURE O BANCO DE DADOS PostgreSQL:"
echo "   - Crie um banco chamado 'pousar_db'"
echo "   - Crie um usuário 'pousar_user' com senha 'pousar_password'"
echo "   - Ou use suas próprias credenciais"
echo ""
echo "2. ATUALIZE O ARQUIVO backend/.env:"
echo "   - Abra backend/.env"
echo "   - Procure por DATABASE_URL"
echo "   - Atualize com suas credenciais PostgreSQL"
echo "   - Formato: postgresql://usuario:senha@localhost:5432/banco"
echo ""
echo "3. EXECUTE AS MIGRATIONS:"
echo "   cd backend"
echo "   npx prisma migrate dev --name init"
echo "   cd .."
echo ""
echo "4. INICIE OS SERVIÇOS (em abas diferentes):"
echo ""
echo "   Terminal 1 - Backend:"
echo "   cd backend && npm run dev"
echo ""
echo "   Terminal 2 - Frontend:"
echo "   cd front && npm run dev"
echo ""
echo "5. ACESSE A APLICAÇÃO:"
echo "   Frontend: http://localhost:5173"
echo "   Backend API: http://localhost:3001/api/health"
echo ""
echo -e "${BLUE}❓ DÚVIDAS COMUNS:${NC}"
echo "   - Se usar Docker: DATABASE_URL=\"postgresql://postgres:postgres@postgres:5432/pousar_db\""
echo "   - Se receber erro de conexão: Verifique que o PostgreSQL está rodando"
echo "   - Se receber erro de URL: Tente usar 'postgres://' em vez de 'postgresql://'"
echo ""
echo -e "${GREEN}✨ Bom desenvolvimento!${NC}"
