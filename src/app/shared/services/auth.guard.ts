import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { LocalStorageService } from './local-storage.service';

const AUTH_TOKEN_KEY = 'authToken';

function hasValidToken(): boolean {
  const localStorageService = inject(LocalStorageService);
  const token = localStorageService.extract<string>(AUTH_TOKEN_KEY);

  return typeof token === 'string' && token.trim().length > 0;
}

function handleUnauthorizedAccess() {
  const router = inject(Router);
  const localStorageService = inject(LocalStorageService);

  localStorageService.remove(AUTH_TOKEN_KEY);
  return router.createUrlTree(['/signin']);
}

export const authGuard: CanActivateFn = () => {
  if (hasValidToken()) {
    return true;
  }

  return handleUnauthorizedAccess();
};

export const authChildGuard: CanActivateChildFn = () => {
  if (hasValidToken()) {
    return true;
  }

  return handleUnauthorizedAccess();
};
