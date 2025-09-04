# Instalar Security MCP en VS Code
param([string]$WorkspaceFolder = $PWD)

Write-Host "Instalando Security MCP en VS Code..." -ForegroundColor Green

# Compilar extensión
Set-Location "vscode-extension"
npm install --save-dev @types/vscode@^1.74.0 @types/node@16.x typescript@^4.9.4
npx tsc -p ./

# Crear directorio de extensiones si no existe
$extensionsDir = "$env:USERPROFILE\.vscode\extensions\security-mcp-1.0.0"
if (!(Test-Path $extensionsDir)) {
    New-Item -ItemType Directory -Path $extensionsDir -Force
}

# Copiar archivos de extensión
Copy-Item -Path "package.json" -Destination $extensionsDir
Copy-Item -Path "out" -Destination $extensionsDir -Recurse -Force

Write-Host "Extensión instalada. Reinicia VS Code y usa:" -ForegroundColor Cyan
Write-Host "- Ctrl+Shift+P -> 'Security: Scan Current File'" -ForegroundColor Yellow
Write-Host "- Ctrl+Shift+P -> 'Security: Get Template'" -ForegroundColor Yellow