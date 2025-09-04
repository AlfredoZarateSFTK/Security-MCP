# Usage Guide

## Command Line Interface

### Security Scan
```bash
node bin/security-scan.cjs <file>
```

### Get Template
```bash
node bin/get-template.cjs <technology> <component>
```

## VS Code Integration

1. Use Command Palette: `Ctrl+Shift+P`
2. Run Task: "Security Scan Current File"
3. Or use shortcuts:
   - `Ctrl+Shift+S` - Scan current file
   - `Ctrl+Shift+T` - Get template

## Available Technologies
- nodejs, python, java, react, dotnet

## Available Components
- auth, api, database, validation, logging