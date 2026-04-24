import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, RouteReuseStrategy, withHashLocation } from '@angular/router';

import { routes } from './app.routes';
import { AppRouteReuseStrategy } from './shared/routing/app-route-reuse.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withHashLocation()),
    AppRouteReuseStrategy,
    {
      provide: RouteReuseStrategy,
      useExisting: AppRouteReuseStrategy,
    },
  ]
};
