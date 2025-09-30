import { SonarQubeConfig } from '../integrations/sonarqube-client.js';
import { InputSanitizer } from '../utils/input-sanitizer.js';

export function loadSonarQubeConfig(): SonarQubeConfig | null {
  // Try environment variables first
  const envConfig = loadFromEnvironment();
  if (envConfig) {
    return envConfig;
  }

  // Try config file
  const fileConfig = loadFromFile();
  if (fileConfig) {
    return fileConfig;
  }

  return null;
}

function loadFromEnvironment(): SonarQubeConfig | null {
  const serverUrl = process.env.SONARQUBE_URL;
  const token = process.env.SONARQUBE_TOKEN;

  if (!serverUrl || !token) {
    return null;
  }

  try {
    return {
      serverUrl: InputSanitizer.sanitizeUrl(serverUrl),
      token,
      organization: process.env.SONARQUBE_ORG ? InputSanitizer.sanitizeOrganization(process.env.SONARQUBE_ORG) : undefined,
      qualityProfile: process.env.SONARQUBE_PROFILE || 'Sonar way'
    };
  } catch (error) {
    console.warn('Invalid SonarQube environment configuration:', error instanceof Error ? error.message : error);
    return null;
  }
}

function loadFromFile(): SonarQubeConfig | null {
  try {
    const fs = eval('require')('fs');
    const path = eval('require')('path');
    
    const configPath = path.join(process.cwd(), 'sonarqube.config.json');
    
    if (!fs.existsSync(configPath)) {
      return null;
    }

    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    
    if (!config.serverUrl || !config.token) {
      return null;
    }

    return config;
  } catch (error) {
    console.warn('Error loading SonarQube config file:', error);
    return null;
  }
}

export const DEFAULT_SONARQUBE_CONFIG: Partial<SonarQubeConfig> = {
  qualityProfile: 'Sonar way'
};