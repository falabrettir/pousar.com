#!/bin/bash

# Script para limpar Docker e reiniciar tudo
# Use quando tiver problemas ou quer começar do zero

set -e

echo "🧹 Limpando Docker e containers antigos..."
echo ""

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# Parar todos os containers
echo "Parando containers..."
docker-compose down -v 2>/dev/null || true

# Remover imagens antigas (opcional)
read -p "Remover imagens Docker antigas também? (s/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    echo "Removendo imagens..."
    docker rmi pousar-api 2>/dev/null || true
    docker rmi pousar-client 2>/dev/null || true
fi

echo -e "${GREEN}✓ Limpeza concluída!${NC}"
echo ""
echo -e "${BLUE}Agora execute:${NC}"
echo "  bash db-setup.sh"
echo ""
