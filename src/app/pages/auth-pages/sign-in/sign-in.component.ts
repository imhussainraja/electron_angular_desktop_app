import { HttpErrorResponse, HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { EMPTY, catchError, finalize } from 'rxjs';
import { AuthPageLayoutComponent } from '../../../shared/layout/auth-page-layout/auth-page-layout.component';
import { LabelComponent } from '../../../shared/components/form/label/label.component';
import { InputFieldComponent } from '../../../shared/components/form/input/input-field.component';
import { FormsModule } from '@angular/forms';
import { LocalStorageService } from '../../../shared/services/local-storage.service';
import { ToastService, ToastType } from '../../../shared/services/toast.service';
import { environment } from '../../../../environments/environment';

interface LoginSuccessData {
  token: string;
}

interface LoginResponse {
  success: boolean;
  data: LoginSuccessData | string | null;
  message: string | null;
  errors: unknown;
}

@Component({
  selector: 'app-sign-in',
  imports: [
    AuthPageLayoutComponent,
    LabelComponent,
    InputFieldComponent,
    FormsModule,
  ],
  templateUrl: './sign-in.component.html',
  styles: ``
})
export class SignInComponent {
  private readonly loginEndpoint = this.buildApiUrl('api/auth/login');
  private readonly authTokenStorageKey = 'authToken';

  showPassword = false;
  isSigningIn = false;

  email = '';
  password = '';

  constructor(
    private readonly http: HttpClient,
    private readonly toastService: ToastService,
    private readonly localStorageService: LocalStorageService,
    private readonly router: Router,
  ) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSignIn() {
    if (this.isSigningIn) {
      return;
    }

    const username = this.email.trim();
    const password = this.password;

    if (!username || !password) {
      this.toastService.showToast('Please enter username and password.', 'Validation', ToastType.warning);
      return;
    }

    this.isSigningIn = true;

    this.http
      .post<LoginResponse>(this.loginEndpoint, { username, password })
      .pipe(
        catchError((error) => {
          this.handleRequestError(error);
          return EMPTY;
        }),
        finalize(() => {
          this.isSigningIn = false;
        }),
      )
      .subscribe((response) => {
        const token = this.extractToken(response);
        if (token) {
          this.localStorageService.store(this.authTokenStorageKey, token);
          this.toastService.showToast('Signed in successfully.', 'Success', ToastType.success);
          this.router.navigateByUrl('/');
          return;
        }

        const apiMessage = typeof response?.data === 'string' ? response.data : response?.message;
        this.toastService.showToast(apiMessage || 'Invalid username or password.', 'Sign In Failed', ToastType.danger);
      });
  }

  private extractToken(response: LoginResponse | null | undefined): string | null {
    if (!response || !response.success || !response.data || typeof response.data !== 'object') {
      return null;
    }

    return response.data.token || null;
  }

  private handleRequestError(error: unknown): void {
    if (!(error instanceof HttpErrorResponse)) {
      this.toastService.showToast('Unable to sign in right now. Please try again.', 'Sign In Failed', ToastType.danger);
      return;
    }

    const apiError = error.error as Partial<LoginResponse> | null;
    const messageFromData = typeof apiError?.data === 'string' ? apiError.data : null;
    const messageFromMessage = typeof apiError?.message === 'string' ? apiError.message : null;

    this.toastService.showToast(
      messageFromData || messageFromMessage || 'Unable to sign in right now. Please try again.',
      'Sign In Failed',
      ToastType.danger,
    );
  }

  private buildApiUrl(path: string): string {
    const baseUrl = environment.baseUrl.replace(/\/+$/, '');
    const normalizedPath = path.replace(/^\/+/, '');

    return `${baseUrl}/${normalizedPath}`;
  }
}
