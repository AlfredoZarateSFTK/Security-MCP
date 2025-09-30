import { SecurityStandard } from '../config/security-standards.js';
import { SonarQubeClient, SonarQubeConfig } from './sonarqube-client.js';
import { RuleMapper } from './rule-mapper.js';
import { CacheManager } from './cache-manager.js';

export class SonarQubeIntegration {
  private client: SonarQubeClient;
  private cache: CacheManager;
  private fallbackStandards: SecurityStandard[];

  constructor(
    config: SonarQubeConfig, 
    fallbackStandards: SecurityStandard[] = []
  ) {
    this.client = new SonarQubeClient(config);
    this.cache = new CacheManager();
    this.fallbackStandards = fallbackStandards;
  }

  async getSecurityStandards(forceRefresh: boolean = false): Promise<SecurityStandard[]> {
    try {
      // Try cache first unless force refresh
      if (!forceRefresh) {
        const cached = await this.cache.get();
        if (cached) {
          console.log('Using cached SonarQube rules');
          return cached;
        }
      }

      // Test connection
      const isConnected = await this.client.testConnection();
      if (!isConnected) {
        console.warn('SonarQube connection failed, using fallback rules');
        return this.fallbackStandards;
      }

      // Fetch rules from SonarQube
      console.log('Fetching rules from SonarQube...');
      const sonarRules = await this.client.getRules();
      
      if (sonarRules.length === 0) {
        console.warn('No rules found in SonarQube, using fallback');
        return this.fallbackStandards;
      }

      // Map to security standards
      const standards = RuleMapper.mapSonarRulesToSecurityStandards(sonarRules);
      
      // Cache the results
      await this.cache.set(standards);
      
      console.log(`Loaded ${standards.length} security standards from SonarQube`);
      return standards;

    } catch (error) {
      console.error('SonarQube integration error:', error);
      
      // Try cache as fallback
      const cached = await this.cache.get();
      if (cached) {
        console.log('Using cached rules due to error');
        return cached;
      }
      
      // Final fallback to local rules
      console.log('Using local fallback rules');
      return this.fallbackStandards;
    }
  }

  async refreshRules(): Promise<SecurityStandard[]> {
    this.cache.clear();
    return this.getSecurityStandards(true);
  }

  getCacheStatus(): { exists: boolean; expired: boolean; age: number } {
    return {
      exists: !this.cache.isExpired(),
      expired: this.cache.isExpired(),
      age: this.cache.getAge()
    };
  }

  async testConnection(): Promise<boolean> {
    return this.client.testConnection();
  }
}