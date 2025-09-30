export interface SonarQubeConfig {
  serverUrl: string;
  token: string;
  organization?: string;
  qualityProfile?: string;
}

export interface SonarQubeRule {
  key: string;
  name: string;
  htmlDesc: string;
  severity: string;
  type: string;
  lang: string;
  tags: string[];
}

export class SonarQubeClient {
  private config: SonarQubeConfig;
  private baseUrl: string;

  constructor(config: SonarQubeConfig) {
    this.config = config;
    this.baseUrl = `${config.serverUrl}/api`;
  }

  async getRules(languages: string[] = ['js', 'ts', 'py', 'java']): Promise<SonarQubeRule[]> {
    const params = new URLSearchParams({
      languages: languages.join(','),
      types: 'VULNERABILITY,SECURITY_HOTSPOT',
      activation: 'true',
      ps: '500'
    });

    if (this.config.organization) {
      params.append('organization', this.config.organization);
    }

    const response = await fetch(`${this.baseUrl}/rules/search?${params}`, {
      headers: {
        'Authorization': `Bearer ${this.config.token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`SonarQube API error: ${response.status}`);
    }

    const data = await response.json();
    return data.rules || [];
  }

  async getQualityProfile(language: string): Promise<any> {
    const params = new URLSearchParams({
      language,
      qualityProfile: this.config.qualityProfile || 'Sonar way'
    });

    if (this.config.organization) {
      params.append('organization', this.config.organization);
    }

    const response = await fetch(`${this.baseUrl}/qualityprofiles/search?${params}`, {
      headers: {
        'Authorization': `Bearer ${this.config.token}`
      }
    });

    if (!response.ok) {
      throw new Error(`Quality Profile API error: ${response.status}`);
    }

    return response.json();
  }

  async testConnection(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/system/status`, {
        headers: {
          'Authorization': `Bearer ${this.config.token}`
        }
      });
      return response.ok;
    } catch {
      return false;
    }
  }
}