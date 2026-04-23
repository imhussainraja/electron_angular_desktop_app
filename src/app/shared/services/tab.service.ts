import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { normalizeUrlPath } from '../routing/route-path.util';

export interface AppTab {
  url: string;
  label: string;
  closable: boolean;
  lastVisitedAt: number;
}

interface CloseTabResult {
  closed: boolean;
  nextActiveUrl: string | null;
}

@Injectable({
  providedIn: 'root',
})
export class TabService {
  private readonly fallbackUrl = '/blank';
  private readonly tabsSubject = new BehaviorSubject<AppTab[]>([]);
  private readonly activeUrlSubject = new BehaviorSubject<string | null>(null);

  readonly tabs$ = this.tabsSubject.asObservable();
  readonly activeUrl$ = this.activeUrlSubject.asObservable();

  syncFromNavigation(url: string, label?: string, tabManaged = true): void {
    if (!tabManaged) {
      this.activeUrlSubject.next(null);
      return;
    }

    this.openOrActivateTab(url, label);
  }

  openOrActivateTab(url: string, label?: string): void {
    const normalizedUrl = normalizeUrlPath(url);
    const now = Date.now();
    const tabs = [...this.tabsSubject.value];
    const tabIndex = tabs.findIndex((tab) => tab.url === normalizedUrl);
    const resolvedLabel = label ?? this.getFallbackLabel(normalizedUrl);
    const closable = true;

    if (tabIndex === -1) {
      tabs.push(this.createTab(normalizedUrl, resolvedLabel, closable, now));
    } else {
      const existingTab = tabs[tabIndex];
      tabs[tabIndex] = {
        ...existingTab,
        label: resolvedLabel || existingTab.label,
        closable: existingTab.closable,
        lastVisitedAt: now,
      };
    }

    this.tabsSubject.next(tabs);
    this.activeUrlSubject.next(normalizedUrl);
  }

  activateTab(url: string): void {
    const normalizedUrl = normalizeUrlPath(url);
    const tabs = [...this.tabsSubject.value];
    const tabIndex = tabs.findIndex((tab) => tab.url === normalizedUrl);

    if (tabIndex === -1) {
      return;
    }

    tabs[tabIndex] = {
      ...tabs[tabIndex],
      lastVisitedAt: Date.now(),
    };

    this.tabsSubject.next(tabs);
    this.activeUrlSubject.next(normalizedUrl);
  }

  closeTab(url: string): CloseTabResult {
    const normalizedUrl = normalizeUrlPath(url);
    const tabs = [...this.tabsSubject.value];
    const activeUrl = this.activeUrlSubject.value;
    const tabIndex = tabs.findIndex((tab) => tab.url === normalizedUrl);

    if (tabIndex === -1) {
      return { closed: false, nextActiveUrl: null };
    }
    if (!tabs[tabIndex].closable) {
      return { closed: false, nextActiveUrl: null };
    }

    const wasActive = activeUrl === normalizedUrl;
    tabs.splice(tabIndex, 1);
    let nextActiveUrl: string | null = null;

    if (tabs.length === 0) {
      this.activeUrlSubject.next(null);
      nextActiveUrl = this.fallbackUrl;
    } else if (wasActive) {
      const previousIndex = Math.max(0, tabIndex - 1);
      nextActiveUrl = tabs[previousIndex]?.url ?? tabs[0].url;
      this.activeUrlSubject.next(nextActiveUrl);
    } else {
      const hasCurrentActive = tabs.some((tab) => tab.url === activeUrl);
      if (!hasCurrentActive) {
        const fallbackActive = tabs[0]?.url ?? null;
        this.activeUrlSubject.next(fallbackActive);
        nextActiveUrl = fallbackActive;
      }
    }

    this.tabsSubject.next(tabs);
    return { closed: true, nextActiveUrl };
  }

  private createTab(url: string, label: string, closable: boolean, lastVisitedAt = Date.now()): AppTab {
    return {
      url: normalizeUrlPath(url),
      label,
      closable,
      lastVisitedAt,
    };
  }

  private getFallbackLabel(url: string): string {
    if (url === '/') {
      return 'Patient List';
    }

    const lastSegment = url.split('/').filter(Boolean).pop() ?? 'Page';
    return lastSegment
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }
}
