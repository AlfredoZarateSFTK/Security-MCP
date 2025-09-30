# Security MCP Server

MCP server for security scanning using SonarQube rules.

## Installation

```bash
npm install
npm run build
```

## Configuration

Set environment variables:
```bash
SONARQUBE_URL=https://sonarcloud.io
SONARQUBE_TOKEN=your_token
SONARQUBE_ORG=your_org
```

## Usage

```bash
# Scan file
node bin/security-scan.cjs examples/test-insecure.js

# As MCP server
node dist/index.js
```