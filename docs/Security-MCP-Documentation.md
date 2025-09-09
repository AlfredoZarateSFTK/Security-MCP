# Security MCP Server - Technical Documentation

## Executive Summary

The Security MCP (Model Context Protocol) Server is a comprehensive security tool designed to standardize and automate security practices across development projects. It provides real-time code scanning, secure code templates, and seamless integration with development environments.

## What is MCP?

Model Context Protocol (MCP) is a standardized protocol that enables AI assistants and development tools to communicate with external services and tools. Our Security MCP Server implements this protocol to provide security-focused capabilities to any MCP-compatible client.

## Architecture Overview

### Core Components

1. **MCP Server Core** (`src/index.ts`)
   - Handles MCP protocol communication
   - Manages tool registration and execution
   - Provides JSON-RPC interface

2. **Security Scanner** (`src/tools/security-scanner.ts`)
   - Analyzes code against organizational security standards
   - Generates security scores and violation reports
   - Supports multiple programming languages

3. **Template Engine** (`src/tools/security-templates.ts`)
   - Provides secure code templates
   - Supports multiple technologies (Node.js, Python, Java, React, .NET)
   - Covers common security components (auth, validation, APIs)

4. **Security Standards** (`src/config/security-standards.ts`)
   - Defines organizational security rules
   - Configurable severity levels
   - Extensible rule system

### Tool Architecture

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   MCP Client    │◄──►│  Security MCP    │◄──►│ Security Rules  │
│ (Claude/VS Code)│    │     Server       │    │   & Templates   │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## Available Tools

### 1. security_scan

**Purpose:** Analyzes source code for security vulnerabilities

**Input Parameters:**
- `code` (string): Source code to analyze
- `filename` (string): Name of the file being analyzed
- `standards` (array, optional): Specific security standards to apply

**Output:**
- Security score (0-100)
- List of violations with severity levels
- Detailed descriptions and suggestions

**Example Usage:**
```json
{
  "name": "security_scan",
  "arguments": {
    "code": "const password = 'hardcoded123';",
    "filename": "auth.js",
    "standards": ["auth", "input-validation"]
  }
}
```

### 2. get_security_template

**Purpose:** Generates secure code templates for different technologies

**Input Parameters:**
- `technology` (string): Target technology (nodejs, python, java, react, dotnet)
- `component` (string): Security component (auth, api, database, validation, logging)

**Output:**
- Ready-to-use secure code template
- Best practices implementation
- Commented explanations

**Example Usage:**
```json
{
  "name": "get_security_template",
  "arguments": {
    "technology": "nodejs",
    "component": "auth"
  }
}
```

## Security Standards

### Authentication and Authorization
- **No Hardcoded Secrets:** Detects hardcoded passwords, API keys, tokens
- **JWT Validation:** Ensures proper JWT token verification
- **Severity:** Critical

### Input Validation
- **SQL Injection Prevention:** Identifies vulnerable query patterns
- **XSS Prevention:** Checks for proper HTML content escaping
- **Severity:** High

### Extensibility
New security standards can be added by modifying `src/config/security-standards.ts`:

```typescript
{
  id: 'new-standard',
  name: 'New Security Standard',
  description: 'Description of the standard',
  severity: 'high',
  rules: [
    {
      id: 'rule-id',
      description: 'Rule description',
      check: (code) => /* validation logic */
    }
  ]
}
```

## Installation and Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Git (for cloning repository)

### Installation Steps

1. **Clone Repository:**
```bash
git clone https://github.com/AlfredoZarateSFTK/Security-MCP.git
cd Security-MCP
```

2. **Install Dependencies:**
```bash
npm install
```

3. **Build Project:**
```bash
npm run build
```

4. **Quick Setup (Automated):**
```bash
.\scripts\quick-setup.ps1
```

## Usage Scenarios

### 1. Command Line Interface

**Security Scanning:**
```bash
# Scan a specific file
node bin/security-scan.cjs examples/test-insecure.js

# Output example:
🔍 Scanning: test-insecure.js
📊 Score: 70/100
🚨 Violations: 3
🔴 Issues found:
1. [CRITICAL] No hardcoded secrets should be present
2. [CRITICAL] JWT tokens must be properly validated
3. [HIGH] Escape HTML content
📄 Report saved to: security-report-[timestamp].txt
```

**Template Generation:**
```bash
# Get authentication template for Node.js
node bin/get-template.cjs nodejs auth

# Output: Secure JWT authentication code
```

### 2. VS Code Integration

**Setup:**
- Tasks are pre-configured in `.vscode/tasks.json`
- Keyboard shortcuts available in `.vscode/keybindings.json`

**Usage:**
1. Open any code file in VS Code
2. Press `Ctrl+Shift+S` to scan current file
3. Press `Ctrl+Shift+T` to get security template
4. Or use Command Palette: `Ctrl+Shift+P` → "Tasks: Run Task"

### 3. MCP Client Integration

**Claude Desktop Configuration:**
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

**Usage in Claude:**
- "Scan this code for security issues"
- "Generate a secure authentication template for Node.js"
- "Check my implementation for vulnerabilities"

### 4. CI/CD Integration

**GitHub Actions Example:**
```yaml
- name: Security Scan
  run: |
    node Security-MCP/bin/security-scan.cjs src/auth.js
    if [ $? -ne 0 ]; then exit 1; fi
```

## Project Structure

```
Security-MCP/
├── bin/                    # Executable CLI tools
│   ├── security-scan.cjs   # Security scanner CLI
│   └── get-template.cjs    # Template generator CLI
├── docs/                   # Documentation
│   ├── USAGE.md           # Usage guide
│   └── Security-MCP-Documentation.md
├── examples/               # Code examples
│   ├── secure-example.js   # Secure code sample
│   └── test-insecure.js   # Insecure code for testing
├── scripts/                # Setup and deployment scripts
│   ├── deploy.ps1         # Deployment script
│   ├── install-vscode.ps1 # VS Code integration
│   └── quick-setup.ps1    # Automated setup
├── src/                    # TypeScript source code
│   ├── config/            # Configuration files
│   │   └── security-standards.ts
│   ├── tools/             # MCP tools implementation
│   │   ├── security-scanner.ts
│   │   └── security-templates.ts
│   └── index.ts           # Main MCP server
├── templates/              # Configuration templates
│   └── mcp-config.json    # MCP configuration template
├── .vscode/               # VS Code integration
│   ├── tasks.json         # Task definitions
│   ├── settings.json      # Project settings
│   └── keybindings.json   # Keyboard shortcuts
├── package.json           # Node.js dependencies
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project overview
```

## Benefits and Use Cases

### For Development Teams
- **Consistent Security Standards:** Ensures all team members follow the same security practices
- **Automated Code Review:** Reduces manual security review overhead
- **Learning Tool:** Helps developers learn secure coding practices
- **Integration Flexibility:** Works with existing development workflows

### For Organizations
- **Standardization:** Enforces organizational security policies across projects
- **Risk Reduction:** Early detection of security vulnerabilities
- **Compliance:** Helps meet security compliance requirements
- **Scalability:** Easy deployment across multiple projects and teams

### For DevOps/CI-CD
- **Automated Security Gates:** Integrates into build pipelines
- **Reporting:** Generates security reports for auditing
- **Fail-Fast:** Catches security issues before deployment

## Extending the System

### Adding New Security Rules

1. **Edit Security Standards:**
```typescript
// src/config/security-standards.ts
{
  id: 'custom-rule',
  name: 'Custom Security Rule',
  description: 'Description of your custom rule',
  severity: 'medium',
  rules: [
    {
      id: 'custom-check',
      description: 'Custom security check',
      check: (code) => {
        // Your validation logic here
        return !code.includes('dangerous-pattern');
      }
    }
  ]
}
```

2. **Rebuild:**
```bash
npm run build
```

### Adding New Templates

1. **Edit Template Engine:**
```typescript
// src/tools/security-templates.ts
export const SECURITY_TEMPLATES = {
  // Add new technology
  golang: {
    auth: `// Secure Go authentication code`,
    validation: `// Secure Go validation code`
  }
};
```

2. **Update Tool Schema:**
```typescript
// Update enum in securityTemplatesTool
enum: ['nodejs', 'python', 'java', 'react', 'dotnet', 'golang']
```

## Troubleshooting

### Common Issues

**1. Module Not Found Errors:**
- Ensure `npm install` was run
- Check Node.js version (16+ required)
- Verify TypeScript compilation: `npm run build`

**2. Permission Errors:**
- Run PowerShell as Administrator for script execution
- Set execution policy: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned`

**3. VS Code Integration Not Working:**
- Reload VS Code window after setup
- Check `.vscode/tasks.json` file paths
- Verify project is opened in correct directory

**4. MCP Server Connection Issues:**
- Ensure server is compiled: `npm run build`
- Check file paths in MCP configuration
- Verify Node.js is in system PATH

### Performance Considerations

- **Large Files:** Scanner processes files in memory; very large files may impact performance
- **Complex Rules:** Extensive regex patterns in security rules may slow scanning
- **Concurrent Usage:** Multiple simultaneous scans may require resource management

## Security Considerations

### Data Privacy
- Code is processed locally; no external transmission
- Reports are saved locally only
- No telemetry or usage tracking

### Access Control
- File system access limited to specified directories
- No network access required for core functionality
- Runs with user-level permissions only

## Future Enhancements

### Planned Features
- **Web Dashboard:** Browser-based interface for security reports
- **Database Integration:** Store scan results and track improvements over time
- **Advanced Rules:** Machine learning-based vulnerability detection
- **Multi-language Support:** Expanded language coverage beyond current set
- **Integration APIs:** REST API for external tool integration

### Community Contributions
- Open source repository accepts pull requests
- Security rule contributions welcome
- Template additions encouraged
- Documentation improvements appreciated

## Support and Maintenance

### Repository
- **GitHub:** https://github.com/AlfredoZarateSFTK/Security-MCP
- **Issues:** Report bugs and feature requests via GitHub Issues
- **Documentation:** Updated documentation available in `/docs` folder

### Version Management
- Semantic versioning (SemVer) used
- Regular updates for new security patterns
- Backward compatibility maintained for major versions

---

*This document provides comprehensive technical documentation for the Security MCP Server. For quick start instructions, see README.md. For usage examples, see docs/USAGE.md.*