import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private readonly projectStorageKeys = new Set<string>([
    'authToken',
    'create-case-test-rates'
  ]);

  store<T>(key: string, value: T): void {
    if (!this.isStorageAvailable()) {
      return;
    }

    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage write failures.
    }
  }

  extract<T>(key: string): T | null {
    if (!this.isStorageAvailable()) {
      return null;
    }

    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  remove(key: string): void {
    if (!this.isStorageAvailable()) {
      return;
    }

    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage delete failures.
    }
  }

  clearProjectStorage(): void {
    if (!this.isStorageAvailable()) {
      return;
    }

    try {
      for (const key of this.projectStorageKeys) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage delete failures.
    }
  }

  private isStorageAvailable(): boolean {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  }
}
