#!/bin/bash

# Script para iniciar o backend com variáveis de ambiente corretas
# Uso: bash start-backend.sh

set -e

cd backend

# Criar .env se não existir
if [ ! -f ".env" ]; then
    echo "⚠️  .env não encontrado, criando..."
    cat > .env << 'EOF'
# Banco de Dados
DATABASE_URL="postgresql://postgres:admin@localhost:5433/pousar_db"

# Segurança
JWT_SECRET="sua_chave_secreta_super_segura_aqui_mudar_em_producao_12345"

# Configuração
NODE_ENV="development"
PORT=3001
EOF
fi

# Exportar variáveis de ambiente
export DATABASE_URL="postgresql://postgres:admin@localhost:5433/pousar_db"
export JWT_SECRET="sua_chave_secreta_super_segura_aqui_mudar_em_producao_12345"
export NODE_ENV="development"
export PORT=3001

echo "🚀 Iniciando Backend..."
echo "📍 http://localhost:3001"
echo ""

npm run dev
