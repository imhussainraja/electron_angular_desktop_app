import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';
import { normalizeUrlPath, snapshotToUrlPath } from './route-path.util';

@Injectable()
export class AppRouteReuseStrategy implements RouteReuseStrategy {
  private readonly maxHandles = 10;
  private readonly storedHandles = new Map<string, DetachedRouteHandle>();
  private readonly lastAccessMap = new Map<string, number>();

  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return !!route.routeConfig && route.data['reuse'] === true;
  }

  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle): void {
    const key = this.getRouteKey(route);
    this.storedHandles.set(key, handle);
    this.touchKey(key);
    this.evictLeastRecentlyUsed(key);
  }

  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    return this.storedHandles.has(this.getRouteKey(route));
  }

  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    const key = this.getRouteKey(route);
    const handle = this.storedHandles.get(key) ?? null;

    if (handle) {
      this.touchKey(key);
    }

    return handle;
  }

  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return future.routeConfig === curr.routeConfig && this.getRouteKey(future) === this.getRouteKey(curr);
  }

  clearByUrl(url: string): void {
    const key = normalizeUrlPath(url);
    this.storedHandles.delete(key);
    this.lastAccessMap.delete(key);
  }

  private getRouteKey(route: ActivatedRouteSnapshot): string {
    return snapshotToUrlPath(route);
  }

  private touchKey(key: string): void {
    this.lastAccessMap.set(key, Date.now());
  }

  private evictLeastRecentlyUsed(excludeKey: string): void {
    while (this.storedHandles.size > this.maxHandles) {
      const candidate = [...this.lastAccessMap.entries()]
        .filter(([key]) => key !== excludeKey && this.storedHandles.has(key))
        .sort((a, b) => a[1] - b[1])[0];

      if (!candidate) {
        break;
      }

      const [keyToRemove] = candidate;
      this.storedHandles.delete(keyToRemove);
      this.lastAccessMap.delete(keyToRemove);
    }
  }
}
