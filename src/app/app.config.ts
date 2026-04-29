import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, RouteReuseStrategy, withHashLocation } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { AppRouteReuseStrategy } from './shared/routing/app-route-reuse.strategy';
import { provideAppToast } from './shared/services/toast.provider';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimations(),
    provideAppToast(),
    provideHttpClient(),
    provideRouter(routes, withHashLocation()),
    AppRouteReuseStrategy,
    {
      provide: RouteReuseStrategy,
      useExisting: AppRouteReuseStrategy,
    },
  ]
};
