# Security MCP Server

MCP (Model Context Protocol) server for security scanning using SonarQube rules with comprehensive input sanitization and injection prevention.

## Features

- **SonarQube Integration**: Fetches security rules directly from SonarQube/SonarCloud
- **Input Sanitization**: Prevents injection attacks on all user inputs
- **Secure Templates**: Provides secure code templates for multiple technologies
- **Intelligent Caching**: 24-hour cache for performance with automatic refresh
- **Fallback System**: Works offline with minimal security rules
- **MCP Protocol**: Compatible with Claude Desktop and other MCP clients

## Installation

```bash
npm install
npm run build
```

## Configuration

### Environment Variables
```bash
SONARQUBE_URL=https://sonarcloud.io
SONARQUBE_TOKEN=your_sonarqube_token
SONARQUBE_ORG=your_organization
SONARQUBE_PROFILE=Sonar way
```

### Configuration File (Alternative)
Create `sonarqube.config.json`:
```json
{
  "serverUrl": "https://sonarcloud.io",
  "token": "squ_your_token_here",
  "organization": "your-org",
  "qualityProfile": "Sonar way"
}
```

## Security Features

### Input Sanitization
All inputs are sanitized to prevent injection attacks:

- **Project Keys**: Alphanumeric + `:_.-` only, max 400 chars
- **Organizations**: Alphanumeric + `_-` only, max 255 chars
- **Languages**: Whitelist validation (`js`, `ts`, `py`, `java`, `cs`, `cpp`, `php`, `go`, `rb`)
- **URLs**: HTTPS-only + domain whitelist (`sonarcloud.io`, `sonarqube.com`)

### Injection Prevention
- ✅ **SQL Injection**: Parameterized queries and input validation
- ✅ **Command Injection**: No shell execution with user input
- ✅ **Path Traversal**: URL validation and path normalization
- ✅ **XSS Prevention**: Input sanitization removes dangerous characters
- ✅ **API Abuse**: Parameter validation prevents malformed requests

## Available Tools

### security_scan
Scans code for vulnerabilities using SonarQube rules:
```json
{
  "code": "const password = 'hardcoded123';",
  "filename": "auth.js",
  "standards": ["sonar-auth"]
}
```

### get_security_template
Generates secure code templates:
```json
{
  "technology": "nodejs",
  "component": "auth"
}
```

**Supported Technologies:**
- Node.js (JWT auth, HTTPS, validation)
- Python (Flask auth, HTTPS, validation)
- Java, React, .NET (templates available)

## Usage

### Command Line
```bash
# Scan a file
node bin/security-scan.cjs examples/test-insecure.js

# Output example:
# 🔍 Scanning: test-insecure.js
# 📊 Score: 70/100
# 🚨 Violations: 3
# 🔴 Issues found:
# 1. [CRITICAL] No hardcoded secrets should be present
# 2. [HIGH] SQL injection prevention required
# 3. [HIGH] XSS prevention needed
```

### MCP Server
```bash
# Start MCP server
node dist/index.js
```

### Claude Desktop Integration
Add to Claude Desktop config:
```json
{
  "mcpServers": {
    "security": {
      "command": "node",
      "args": ["path/to/Security-MCP/dist/index.js"]
    }
  }
}
```

## Architecture

### SonarQube Integration Flow
```
SonarQube API → Input Sanitization → Rule Mapping → Cache → Security Scanner
     ↓ (if unavailable)
Fallback Rules → Security Scanner
```

### Security Standards Categories
- **Authentication (SonarQube)**: JWT, OAuth, session management
- **Injection Prevention (SonarQube)**: SQL, NoSQL, command injection
- **Cryptography (SonarQube)**: Encryption, hashing, key management
- **Transport Security (SonarQube)**: HTTPS, TLS, certificate validation
- **General Security (SonarQube)**: Input validation, output encoding

## Cache Management

- **Location**: `.cache/sonarqube-rules.json`
- **TTL**: 24 hours
- **Auto-refresh**: On cache expiration
- **Fallback**: Local minimal rules if SonarQube unavailable

## Error Handling

- **Connection Failures**: Automatic fallback to cached/local rules
- **Invalid Tokens**: Graceful degradation with warning messages
- **Malformed Input**: Sanitization with descriptive error messages
- **API Limits**: Respect rate limiting with exponential backoff

## Troubleshooting

### Common Issues

**SonarQube Connection Failed:**
- Verify token has correct permissions
- Check organization name is correct
- Ensure HTTPS URL format

**No Rules Found:**
- Token may lack "Browse" permission
- Organization may not exist
- Quality profile may be empty

**Input Validation Errors:**
- Check for special characters in project keys
- Verify language codes are supported
- Ensure URLs use HTTPS protocol

### Debug Mode
```bash
# Enable verbose logging
DEBUG=security-mcp node bin/security-scan.cjs file.js
```

## Security Best Practices

### Token Management
- Use environment variables for tokens
- Rotate tokens regularly
- Limit token permissions to minimum required
- Never commit tokens to version control

### Input Validation
- All user inputs are sanitized before processing
- Whitelist approach for allowed characters
- Length limits enforced on all parameters
- URL validation prevents malicious redirects

### Error Messages
- No sensitive information exposed in errors
- Generic error messages for security failures
- Detailed logging for debugging (not user-facing)

## Contributing

### Adding New Security Rules
1. Rules are fetched from SonarQube automatically
2. Custom mapping in `src/integrations/rule-mapper.ts`
3. Test with `examples/test-insecure.js`

### Adding New Templates
1. Edit `src/tools/security-templates.ts`
2. Add technology/component combination
3. Follow secure coding patterns
4. Include proper input validation

## License

MIT License - See LICENSE file for details.