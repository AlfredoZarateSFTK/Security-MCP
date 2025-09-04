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

export const SECURITY_STANDARDS: SecurityStandard[] = [
  {
    id: 'auth',
    name: 'Authentication and Authorization',
    description: 'Security validations for authentication',
    severity: 'critical',
    rules: [
      {
        id: 'no-hardcoded-secrets',
        description: 'No hardcoded secrets should be present',
        pattern: '(password|secret|key|token)\\s*=\\s*["\'][^"\']+["\']',
        check: (code) => !/(?:password|secret|key|token)\s*=\s*["'][^"']+["']/i.test(code)
      },
      {
        id: 'jwt-validation',
        description: 'JWT tokens must be properly validated',
        check: (code) => code.includes('jwt.verify') || !code.includes('jwt.')
      }
    ]
  },
  {
    id: 'input-validation',
    name: 'Input Validation',
    description: 'Validations to prevent injections',
    severity: 'high',
    rules: [
      {
        id: 'sql-injection',
        description: 'Prevent SQL injection',
        check: (code) => !/(query|execute)\s*\(\s*["'][^"']*\+/.test(code)
      },
      {
        id: 'xss-prevention',
        description: 'Escape HTML content',
        check: (code) => !code.includes('innerHTML') || code.includes('sanitize')
      }
    ]
  }
];