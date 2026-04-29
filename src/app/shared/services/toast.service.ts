import { Injectable } from '@angular/core';
import { ActiveToast, ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(private readonly toastr: ToastrService) {}

  showToast(message: string, title: string, type: ToastType): ActiveToast<unknown> {
    let toastRef: ActiveToast<unknown>;

    switch (type) {
      case ToastType.success:
        toastRef = this.toastr.success(message, title, { toastClass: type });
        break;
      case ToastType.info:
        toastRef = this.toastr.info(message, title, { toastClass: type });
        break;
      case ToastType.warning:
        toastRef = this.toastr.warning(message, title, { toastClass: type });
        break;
      case ToastType.danger:
      default:
        toastRef = this.toastr.error(message, title, { toastClass: type });
        break;
    }

    toastRef.onTap.subscribe(() => this.toastClick());
    return toastRef;
  }

  public toastClick(): void {
    // not implemented
  }
}

export enum ToastType {
  success = 'e-toast-success',
  info = 'e-toast-info',
  danger = 'e-toast-danger',
  warning = 'e-toast-warning',
}

