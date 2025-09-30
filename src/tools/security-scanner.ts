import { Tool } from '@modelcontextprotocol/sdk/types.js';
import { SECURITY_STANDARDS, FALLBACK_STANDARDS, SecurityStandard } from '../config/security-standards.js';
import { SonarQubeIntegration } from '../integrations/sonarqube-integration.js';
import { loadSonarQubeConfig } from '../config/sonarqube-config.js';

export interface SecurityScanResult {
  file: string;
  violations: SecurityViolation[];
  score: number;
}

export interface SecurityViolation {
  ruleId: string;
  severity: string;
  description: string;
  line?: number;
  suggestion?: string;
}

export const securityScannerTool: Tool = {
  name: 'security_scan',
  description: 'Escanea código en busca de vulnerabilidades de seguridad según estándares organizacionales',
  inputSchema: {
    type: 'object',
    properties: {
      code: { type: 'string', description: 'Código a analizar' },
      filename: { type: 'string', description: 'Nombre del archivo' },
      standards: { 
        type: 'array', 
        items: { type: 'string' },
        description: 'IDs de estándares a aplicar (opcional, por defecto todos)'
      }
    },
    required: ['code', 'filename']
  }
};

export async function scanCode(code: string, filename: string, standardIds?: string[]): Promise<SecurityScanResult> {
  let securityStandards: SecurityStandard[] = [];
  
  const sonarConfig = loadSonarQubeConfig();
  if (sonarConfig) {
    try {
      const sonarIntegration = new SonarQubeIntegration(sonarConfig, FALLBACK_STANDARDS);
      securityStandards = await sonarIntegration.getSecurityStandards();
    } catch (error) {
      console.warn('SonarQube error, using fallback standards:', error);
      securityStandards = FALLBACK_STANDARDS;
    }
  } else {
    console.warn('No SonarQube config found, using fallback standards');
    securityStandards = FALLBACK_STANDARDS;
  }
  
  const applicableStandards = standardIds 
    ? securityStandards.filter(s => standardIds.includes(s.id))
    : securityStandards;

  const violations: SecurityViolation[] = [];
  
  for (const standard of applicableStandards) {
    for (const rule of standard.rules) {
      if (!rule.check(code)) {
        violations.push({
          ruleId: rule.id,
          severity: standard.severity,
          description: rule.description,
          suggestion: rule.fix
        });
      }
    }
  }

  const score = Math.max(0, 100 - (violations.length * 10));
  
  return {
    file: filename,
    violations,
    score
  };
}