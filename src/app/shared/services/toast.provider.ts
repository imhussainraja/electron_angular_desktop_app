import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideToastr } from 'ngx-toastr';

export function provideAppToast(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideToastr({
      timeOut: 8000,
      closeButton: true,
      positionClass: 'toast-bottom-left',
    }),
  ]);
}

