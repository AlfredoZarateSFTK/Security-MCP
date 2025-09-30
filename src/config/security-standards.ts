export interface SecurityStandard {
  id: string;
  name: string;
  description: string;
  rules: SecurityRule[];
  severity: 'low' | 'medium' | 'high' | 'critical';
}

export interface SecurityRule {
  id: string;
  description: string;
  pattern?: string;
  check: (code: string) => boolean;
  fix?: string;
}

// Minimal fallback standards for when SonarQube is unavailable
export const FALLBACK_STANDARDS: SecurityStandard[] = [
  {
    id: 'fallback-critical',
    name: 'Critical Security (Fallback)',
    description: 'Essential security checks when SonarQube unavailable',
    severity: 'critical',
    rules: [
      {
        id: 'no-hardcoded-secrets',
        description: 'No hardcoded secrets should be present',
        check: (code) => !/(?:password|secret|key|token)\s*=\s*["'][^"']+["']/i.test(code)
      }
    ]
  }
];

// Empty array - forces SonarQube usage
export const SECURITY_STANDARDS: SecurityStandard[] = [];