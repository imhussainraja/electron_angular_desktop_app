import { ActivatedRouteSnapshot, PRIMARY_OUTLET } from '@angular/router';

export function normalizeUrlPath(url: string): string {
  const withoutFragment = url.split('#')[0] ?? '';
  const withoutQuery = withoutFragment.split('?')[0] ?? '';
  const withLeadingSlash = withoutQuery.startsWith('/') ? withoutQuery : `/${withoutQuery}`;

  if (withLeadingSlash === '/') {
    return '/';
  }

  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, '');
  return withoutTrailingSlash === '' ? '/' : withoutTrailingSlash;
}

export function snapshotToUrlPath(route: ActivatedRouteSnapshot): string {
  const segments: string[] = [];

  for (const snapshot of route.pathFromRoot) {
    if (snapshot.outlet !== PRIMARY_OUTLET) {
      continue;
    }

    for (const segment of snapshot.url) {
      if (segment.path !== '') {
        segments.push(segment.path);
      }
    }
  }

  return normalizeUrlPath(`/${segments.join('/')}`);
}
