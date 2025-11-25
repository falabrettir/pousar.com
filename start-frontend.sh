#!/bin/bash

# Script para iniciar o frontend
# Uso: bash start-frontend.sh

set -e

cd front

echo "🚀 Iniciando Frontend..."
echo "📍 http://localhost:5173 (ou próxima porta disponível)"
echo ""

npm run dev
