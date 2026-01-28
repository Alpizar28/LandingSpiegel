# Script de deployment para Windows PowerShell
# Uso: .\deploy.ps1

Write-Host "🚀 Iniciando proceso de deployment..." -ForegroundColor Cyan

# 1. Limpiar build anterior
Write-Host "🧹 Limpiando builds anteriores..." -ForegroundColor Yellow
Remove-Item -Path "out" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path ".next" -Recurse -Force -ErrorAction SilentlyContinue

# 2. Instalar dependencias
Write-Host "📦 Instalando dependencias..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error instalando dependencias" -ForegroundColor Red
    exit 1
}

# 3. Compilar proyecto
Write-Host "🔨 Compilando proyecto..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Error en la compilación" -ForegroundColor Red
    exit 1
}

# 4. Verificar que la carpeta out existe
if (Test-Path "out") {
    Write-Host ""
    Write-Host "✅ Compilación exitosa!" -ForegroundColor Green
    Write-Host "📁 Archivos listos en la carpeta 'out/'" -ForegroundColor Green
    Write-Host ""
    Write-Host "📤 Próximo paso:" -ForegroundColor Cyan
    Write-Host "   Sube el contenido de 'out/' a tu servidor Hostinger" -ForegroundColor White
    Write-Host "   Directorio destino: public_html/" -ForegroundColor White
    Write-Host ""
    Write-Host "💡 Tip: Puedes usar FTP, SFTP o el File Manager de Hostinger" -ForegroundColor Yellow
} else {
    Write-Host "❌ Error: No se generó la carpeta 'out/'" -ForegroundColor Red
    Write-Host "Revisa los errores arriba" -ForegroundColor Red
    exit 1
}
