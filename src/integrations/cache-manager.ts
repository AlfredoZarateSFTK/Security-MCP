import { SecurityStandard } from '../config/security-standards.js';
import * as fs from 'fs';
import * as path from 'path';

export interface CacheEntry {
  standards: SecurityStandard[];
  timestamp: number;
  ttl: number; // Time to live in milliseconds
}

export class CacheManager {
  private cacheDir: string;
  private cacheFile: string;
  private defaultTTL: number = 24 * 60 * 60 * 1000; // 24 hours

  constructor(cacheDir: string = '.cache') {
    this.cacheDir = cacheDir;
    this.cacheFile = path.join(cacheDir, 'sonarqube-rules.json');
    this.ensureCacheDir();
  }

  private ensureCacheDir(): void {
    if (!fs.existsSync(this.cacheDir)) {
      fs.mkdirSync(this.cacheDir, { recursive: true });
    }
  }

  async get(): Promise<SecurityStandard[] | null> {
    try {
      if (!fs.existsSync(this.cacheFile)) {
        return null;
      }

      const data = fs.readFileSync(this.cacheFile, 'utf8');
      const cache: CacheEntry = JSON.parse(data);

      // Check if cache is expired
      if (Date.now() > cache.timestamp + cache.ttl) {
        this.clear();
        return null;
      }

      return cache.standards;
    } catch (error) {
      console.warn('Cache read error:', error);
      return null;
    }
  }

  async set(standards: SecurityStandard[], ttl?: number): Promise<void> {
    try {
      const cache: CacheEntry = {
        standards,
        timestamp: Date.now(),
        ttl: ttl || this.defaultTTL
      };

      fs.writeFileSync(this.cacheFile, JSON.stringify(cache, null, 2));
    } catch (error) {
      console.warn('Cache write error:', error);
    }
  }

  clear(): void {
    try {
      if (fs.existsSync(this.cacheFile)) {
        fs.unlinkSync(this.cacheFile);
      }
    } catch (error) {
      console.warn('Cache clear error:', error);
    }
  }

  isExpired(): boolean {
    try {
      if (!fs.existsSync(this.cacheFile)) {
        return true;
      }

      const data = fs.readFileSync(this.cacheFile, 'utf8');
      const cache: CacheEntry = JSON.parse(data);
      
      return Date.now() > cache.timestamp + cache.ttl;
    } catch {
      return true;
    }
  }

  getAge(): number {
    try {
      if (!fs.existsSync(this.cacheFile)) {
        return -1;
      }

      const data = fs.readFileSync(this.cacheFile, 'utf8');
      const cache: CacheEntry = JSON.parse(data);
      
      return Date.now() - cache.timestamp;
    } catch {
      return -1;
    }
  }
}