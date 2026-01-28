#!/bin/bash

# Script de deployment automático para Hostinger
# Uso: ./deploy.sh

echo "🚀 Iniciando proceso de deployment..."

# 1. Limpiar build anterior
echo "🧹 Limpiando builds anteriores..."
rm -rf out .next

# 2. Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# 3. Compilar proyecto
echo "🔨 Compilando proyecto..."
npm run build

# 4. Verificar que la carpeta out existe
if [ -d "out" ]; then
    echo "✅ Compilación exitosa!"
    echo "📁 Archivos listos en la carpeta 'out/'"
    echo ""
    echo "📤 Próximo paso:"
    echo "   Sube el contenido de 'out/' a tu servidor Hostinger"
    echo "   Directorio destino: public_html/"
    echo ""
    echo "💡 Tip: Puedes usar FTP, SFTP o el File Manager de Hostinger"
else
    echo "❌ Error: No se generó la carpeta 'out/'"
    echo "Revisa los errores arriba"
    exit 1
fi
