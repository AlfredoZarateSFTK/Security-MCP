import { SecurityStandard, SecurityRule } from '../config/security-standards.js';
import { SonarQubeRule } from './sonarqube-client.js';

export class RuleMapper {
  
  static mapSonarRulesToSecurityStandards(sonarRules: SonarQubeRule[]): SecurityStandard[] {
    const standardsMap = new Map<string, SecurityStandard>();

    for (const rule of sonarRules) {
      const category = this.categorizeRule(rule);
      const severity = this.mapSeverity(rule.severity);
      
      if (!standardsMap.has(category.id)) {
        standardsMap.set(category.id, {
          id: category.id,
          name: category.name,
          description: category.description,
          severity,
          rules: []
        });
      }

      const standard = standardsMap.get(category.id)!;
      standard.rules.push(this.createSecurityRule(rule));
    }

    return Array.from(standardsMap.values());
  }

  private static categorizeRule(rule: SonarQubeRule): { id: string; name: string; description: string } {
    const tags = rule.tags.join(' ').toLowerCase();
    const name = rule.name.toLowerCase();

    if (tags.includes('auth') || name.includes('jwt') || name.includes('password')) {
      return {
        id: 'sonar-auth',
        name: 'Authentication (SonarQube)',
        description: 'Authentication and authorization rules from SonarQube'
      };
    }

    if (tags.includes('injection') || name.includes('sql') || name.includes('xss')) {
      return {
        id: 'sonar-injection',
        name: 'Injection Prevention (SonarQube)',
        description: 'Injection prevention rules from SonarQube'
      };
    }

    if (tags.includes('crypto') || name.includes('encrypt') || name.includes('hash')) {
      return {
        id: 'sonar-crypto',
        name: 'Cryptography (SonarQube)',
        description: 'Cryptographic security rules from SonarQube'
      };
    }

    if (tags.includes('https') || name.includes('ssl') || name.includes('tls')) {
      return {
        id: 'sonar-transport',
        name: 'Secure Transport (SonarQube)',
        description: 'Transport security rules from SonarQube'
      };
    }

    return {
      id: 'sonar-general',
      name: 'General Security (SonarQube)',
      description: 'General security rules from SonarQube'
    };
  }

  private static mapSeverity(sonarSeverity: string): 'low' | 'medium' | 'high' | 'critical' {
    switch (sonarSeverity.toUpperCase()) {
      case 'BLOCKER':
      case 'CRITICAL':
        return 'critical';
      case 'MAJOR':
        return 'high';
      case 'MINOR':
        return 'medium';
      case 'INFO':
      default:
        return 'low';
    }
  }

  private static createSecurityRule(sonarRule: SonarQubeRule): SecurityRule {
    return {
      id: sonarRule.key,
      description: this.cleanDescription(sonarRule.name),
      check: (code: string) => this.createRuleCheck(sonarRule, code),
      fix: `See SonarQube rule: ${sonarRule.key}`
    };
  }

  private static cleanDescription(htmlDesc: string): string {
    return htmlDesc.replace(/<[^>]*>/g, '').trim();
  }

  private static createRuleCheck(rule: SonarQubeRule, code: string): boolean {
    // Basic pattern matching based on SonarQube rule patterns
    const ruleKey = rule.key.toLowerCase();
    
    // JWT related rules
    if (ruleKey.includes('jwt')) {
      if (ruleKey.includes('expir')) {
        return code.includes('expiresIn') || !code.includes('jwt.sign');
      }
      return code.includes('jwt.verify') || !code.includes('jwt.');
    }

    // SQL injection rules
    if (ruleKey.includes('sql') || ruleKey.includes('injection')) {
      return !/(query|execute)\s*\(\s*["'][^"']*\+/.test(code);
    }

    // Hardcoded secrets
    if (ruleKey.includes('hardcoded') || ruleKey.includes('secret')) {
      return !/(?:password|secret|key|token)\s*=\s*["'][^"']+["']/i.test(code);
    }

    // HTTPS rules
    if (ruleKey.includes('https') || ruleKey.includes('ssl')) {
      return code.includes('https://') || !code.includes('http://');
    }

    // Default: assume rule passes (would need more sophisticated mapping)
    return true;
  }
}