# Script de despliegue para Security MCP
param(
    [string]$ProjectPath = ".",
    [string]$ConfigName = "security-mcp"
)

Write-Host "Desplegando Security MCP en: $ProjectPath" -ForegroundColor Green

# Compilar el servidor MCP
Write-Host "Compilando servidor..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Error "Error en compilación"
    exit 1
}

# Crear directorio de configuración en el proyecto destino
$configDir = Join-Path $ProjectPath ".mcp"
if (!(Test-Path $configDir)) {
    New-Item -ItemType Directory -Path $configDir -Force
    Write-Host "Directorio .mcp creado" -ForegroundColor Green
}

# Copiar archivos compilados
$distPath = Join-Path $configDir "security-server"
Copy-Item -Path "dist" -Destination $distPath -Recurse -Force
Copy-Item -Path "package.json" -Destination $distPath -Force

# Copiar y personalizar configuración
$configTemplate = Get-Content "templates\mcp-config.json" | ConvertFrom-Json
$configTemplate.mcpServers.security.args[0] = Join-Path $distPath "index.js"

$configPath = Join-Path $ProjectPath "mcp-config.json"
$configTemplate | ConvertTo-Json -Depth 10 | Set-Content $configPath

Write-Host "Security MCP desplegado exitosamente en: $ProjectPath" -ForegroundColor Green
Write-Host "Configuración guardada en: $configPath" -ForegroundColor Cyan