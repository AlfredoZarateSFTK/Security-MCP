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
      },
      {
        id: 'jwt-expiration',
        description: 'JWT tokens must have expiration time',
        check: (code) => code.includes('expiresIn') || !code.includes('jwt.sign')
      },
      {
        id: 'refresh-token',
        description: 'Refresh tokens should be implemented for long-lived sessions',
        check: (code) => code.includes('refreshToken') || !code.includes('jwt.sign')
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
  },
  {
    id: 'https-config',
    name: 'HTTPS Configuration',
    description: 'Secure HTTPS setup with proper certificates',
    severity: 'high',
    rules: [
      {
        id: 'https-enabled',
        description: 'HTTPS must be enabled for production',
        check: (code) => code.includes('https.createServer') || (code.includes('app.listen') && code.includes('443'))
      },
      {
        id: 'cert-validation',
        description: 'SSL certificates must be properly configured',
        check: (code) => !code.includes('rejectUnauthorized: false') && !code.includes('NODE_TLS_REJECT_UNAUTHORIZED')
      },
      {
        id: 'hsts-header',
        description: 'HTTP Strict Transport Security header should be set',
        check: (code) => code.includes('Strict-Transport-Security') || code.includes('helmet')
      }
    ]
  }
];