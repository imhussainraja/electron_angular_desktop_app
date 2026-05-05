import { Injectable } from '@angular/core';
import { ActiveToast, ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(private readonly toastr: ToastrService) {}

  showToast(message: string, title: string, type: ToastType): ActiveToast<unknown> {
    let toastRef: ActiveToast<unknown>;
    const toastClass = this.getToastClass(type);

    switch (type) {
      case ToastType.success:
        toastRef = this.toastr.success(message, title, { toastClass });
        break;
      case ToastType.info:
        toastRef = this.toastr.info(message, title, { toastClass });
        break;
      case ToastType.warning:
        toastRef = this.toastr.warning(message, title, { toastClass });
        break;
      case ToastType.danger:
      default:
        toastRef = this.toastr.error(message, title, { toastClass });
        break;
    }

    toastRef.onTap.subscribe(() => this.toastClick());
    return toastRef;
  }

  public toastClick(): void {
    // not implemented
  }

  private getToastClass(type: ToastType): string {
    return `ngx-toastr ${type}`;
  }
}

export enum ToastType {
  success = 'e-toast-success',
  info = 'e-toast-info',
  danger = 'e-toast-danger',
  warning = 'e-toast-warning',
}
