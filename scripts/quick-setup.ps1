# Quick setup script
Write-Host "Setting up Security MCP..." -ForegroundColor Green

# Build
npm install
npm run build

# Test
Write-Host "Testing scanner..." -ForegroundColor Yellow
node bin/security-scan.cjs examples/test-insecure.js

Write-Host "Testing template..." -ForegroundColor Yellow
node bin/get-template.cjs nodejs auth

Write-Host "Setup complete!" -ForegroundColor Green