# Security MCP Server

MCP (Model Context Protocol) server for implementing consistent security practices in development projects.

## Features

- **Security scanning**: Analyzes code according to organizational standards
- **Secure templates**: Provides secure code base for different technologies
- **Reusable configuration**: Easy implementation across multiple projects

## Installation

```bash
npm install
npm run build
```

## Configuration

1. Copy `templates/mcp-config.json` to your project
2. Update the MCP server path
3. Configure required standards

## Available Tools

### security_scan
Scans code for vulnerabilities:
```json
{
  "code": "const password = 'hardcoded123';",
  "filename": "auth.js",
  "standards": ["auth"]
}
```

### get_security_template
Gets secure code templates:
```json
{
  "technology": "nodejs",
  "component": "auth"
}
```

## Usage in Projects

1. **Installation**: Copy the compiled MCP server
2. **Configuration**: Use the configuration template
3. **Integration**: Configure your IDE/tool to use the MCP
4. **Validation**: Run automatic scans in CI/CD

## Included Standards

- Authentication and authorization
- Input validation
- Injection prevention
- Secure secrets handling

## Extension

To add new standards, modify `src/config/security-standards.ts` and recompile.

## Command Line Usage

```bash
# Scan a file
node bin/security-scan.cjs examples/test-insecure.js

# Get a template
node bin/get-template.cjs nodejs auth

# Quick setup
.\scripts\quick-setup.ps1
```

## VS Code Integration

Use `Ctrl+Shift+P` and run:
- "Security Scan Current File"
- "Get Security Template"

Or use shortcuts:
- `Ctrl+Shift+S` - Scan current file
- `Ctrl+Shift+T` - Get template