export class InputSanitizer {
  
  static sanitizeProjectKey(projectKey: string): string {
    if (!projectKey || typeof projectKey !== 'string') {
      throw new Error('Invalid project key');
    }

    // Remove dangerous characters for SonarQube API
    const sanitized = projectKey
      .replace(/[^a-zA-Z0-9:_.-]/g, '') // Only allow alphanumeric, colon, underscore, dot, dash
      .substring(0, 400); // SonarQube project key max length

    if (sanitized.length === 0) {
      throw new Error('Project key contains no valid characters');
    }

    return sanitized;
  }

  static sanitizeOrganization(org: string): string {
    if (!org || typeof org !== 'string') {
      throw new Error('Invalid organization');
    }

    const sanitized = org
      .replace(/[^a-zA-Z0-9_-]/g, '') // Only alphanumeric, underscore, dash
      .substring(0, 255);

    if (sanitized.length === 0) {
      throw new Error('Organization contains no valid characters');
    }

    return sanitized;
  }

  static sanitizeLanguage(lang: string): string {
    const allowedLanguages = ['js', 'ts', 'py', 'java', 'cs', 'cpp', 'php', 'go', 'rb'];
    
    if (!allowedLanguages.includes(lang)) {
      throw new Error(`Unsupported language: ${lang}`);
    }

    return lang;
  }

  static sanitizeUrl(url: string): string {
    try {
      const parsed = new URL(url);
      
      // Only allow HTTPS
      if (parsed.protocol !== 'https:') {
        throw new Error('Only HTTPS URLs allowed');
      }

      // Whitelist allowed domains
      const allowedDomains = ['sonarcloud.io', 'sonarqube.com'];
      const isAllowed = allowedDomains.some(domain => 
        parsed.hostname === domain || parsed.hostname.endsWith(`.${domain}`)
      );

      if (!isAllowed) {
        throw new Error('Domain not allowed');
      }

      return parsed.toString();
    } catch (error) {
      throw new Error(`Invalid URL: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}