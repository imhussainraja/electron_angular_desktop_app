import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router, RouterModule } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { AppRouteReuseStrategy } from '../../routing/app-route-reuse.strategy';
import { normalizeUrlPath } from '../../routing/route-path.util';
import { AppTab, TabService } from '../../services/tab.service';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    RouterModule,
  ],
  templateUrl: './app-header.component.html',
})
export class AppHeaderComponent implements OnInit, OnDestroy {
  readonly tabs$;
  readonly activeUrl$;

  private navigationSubscription?: Subscription;

  constructor(
    private readonly router: Router,
    private readonly tabService: TabService,
    private readonly routeReuseStrategy: AppRouteReuseStrategy,
  ) {
    this.tabs$ = this.tabService.tabs$;
    this.activeUrl$ = this.tabService.activeUrl$;
  }

  ngOnInit(): void {
    this.syncTabFromCurrentRoute();
    this.navigationSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.syncTabFromCurrentRoute());
  }

  ngOnDestroy(): void {
    this.navigationSubscription?.unsubscribe();
  }

  onTabClick(tab: AppTab): void {
    this.tabService.activateTab(tab.url);
    void this.router.navigateByUrl(tab.url);
  }

  onCloseTab(tab: AppTab, event: MouseEvent): void {
    event.stopPropagation();
    const closeResult = this.tabService.closeTab(tab.url);

    if (!closeResult.closed) {
      return;
    }

    this.routeReuseStrategy.clearByUrl(tab.url);

    if (closeResult.nextActiveUrl) {
      void this.router.navigateByUrl(closeResult.nextActiveUrl);
    }
  }

  private syncTabFromCurrentRoute(): void {
    const normalizedUrl = normalizeUrlPath(this.router.url);
    const leafSnapshot = this.getLeafRouteSnapshot(this.router.routerState.snapshot.root);
    const tabManaged = leafSnapshot.data['tabManaged'] !== false;
    const tabLabel = this.resolveTabLabel(leafSnapshot, normalizedUrl);
    this.tabService.syncFromNavigation(normalizedUrl, tabLabel, tabManaged);
  }

  private getLeafRouteSnapshot(rootSnapshot: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    let current = rootSnapshot;
    while (current.firstChild) {
      current = current.firstChild;
    }
    return current;
  }

  private resolveTabLabel(leafSnapshot: ActivatedRouteSnapshot, url: string): string {
    const configuredLabel = leafSnapshot.data['tabLabel'];
    if (typeof configuredLabel === 'string' && configuredLabel.trim() !== '') {
      return configuredLabel;
    }

    if (url === '/') {
      return 'Home';
    }

    const routePath = leafSnapshot.routeConfig?.path ?? '';
    if (routePath !== '') {
      return this.toTitleCase(routePath);
    }

    const urlSegment = url.split('/').filter(Boolean).pop() ?? 'Page';
    return this.toTitleCase(urlSegment);
  }

  private toTitleCase(value: string): string {
    return value
      .split('-')
      .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
      .join(' ');
  }
}
