#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { 
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

import { securityScannerTool, scanCode } from './tools/security-scanner.js';
import { securityTemplatesTool, getSecurityTemplate } from './tools/security-templates.js';

const server = new Server(
  {
    name: 'security-mcp-server',
    version: '1.0.0',
  }
);

// Registrar herramientas
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [securityScannerTool, securityTemplatesTool],
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case 'security_scan': {
      const { code, filename, standards } = args as any;
      const result = await scanCode(code, filename, standards);
      return {
        content: [
          {
            type: 'text',
            text: JSON.stringify(result, null, 2),
          },
        ],
      };
    }

    case 'get_security_template': {
      const { technology, component } = args as any;
      const template = getSecurityTemplate(technology, component);
      return {
        content: [
          {
            type: 'text',
            text: template,
          },
        ],
      };
    }

    default:
      throw new Error(`Herramienta desconocida: ${name}`);
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Security MCP Server iniciado');
}

main().catch((error) => {
  console.error('Error:', error);
  process.exit(1);
});