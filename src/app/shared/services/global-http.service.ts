import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ToastService, ToastType } from './toast.service';

export interface RequestOptions {
  headers?: HttpHeaders | Record<string, string | string[]>;
  params?: HttpParams | Record<string, string | number | boolean | ReadonlyArray<string | number | boolean>>;
}

@Injectable({
  providedIn: 'root',
})
export class GlobalHttpService {
  private readonly baseUrl = environment.baseUrl;

  constructor(
    private readonly http: HttpClient,
    private readonly toastService: ToastService,
  ) {}

  get<T>(endpoint: string, options?: RequestOptions): Observable<T> {
    return this.http
      .get<T>(this.buildUrl(endpoint), options)
      .pipe(catchError((error) => this.handleError(error)));
  }

  post<T>(endpoint: string, body: unknown, options?: RequestOptions): Observable<T> {
    return this.http
      .post<T>(this.buildUrl(endpoint), body, options)
      .pipe(catchError((error) => this.handleError(error)));
  }

  put<T>(endpoint: string, body: unknown, options?: RequestOptions): Observable<T> {
    return this.http
      .put<T>(this.buildUrl(endpoint), body, options)
      .pipe(catchError((error) => this.handleError(error)));
  }

  patch<T>(endpoint: string, body: unknown, options?: RequestOptions): Observable<T> {
    return this.http
      .patch<T>(this.buildUrl(endpoint), body, options)
      .pipe(catchError((error) => this.handleError(error)));
  }

  delete<T>(endpoint: string, options?: RequestOptions): Observable<T> {
    return this.http
      .delete<T>(this.buildUrl(endpoint), options)
      .pipe(catchError((error) => this.handleError(error)));
  }

  private buildUrl(endpoint: string): string {
    return `${this.baseUrl}${endpoint.replace(/^\/+/, '')}`;
  }

  private handleError(error: unknown): Observable<never> {
    if (error instanceof HttpErrorResponse) {
      const message = this.resolveErrorMessage(error);
      const title = error.status === 401 ? 'Unauthorized' : 'Request Failed';

      this.toastService.showToast(message, title, ToastType.danger);

      const normalizedError = {
        status: error.status,
        message,
        url: error.url ?? '',
      };

      return throwError(() => normalizedError);
    }

    this.toastService.showToast('Unexpected error occurred', 'Unexpected Error', ToastType.danger);

    return throwError(() => ({
      status: -1,
      message: 'Something went wrong.',
      url: '',
    }));
  }

  private resolveErrorMessage(error: HttpErrorResponse): string {
    if (error.status === 401) {
      return 'Your session is not authorized. Please sign in again.';
    }

    if (error.status === 400) {
      const payload = error.error as { errors?: Record<string, unknown> } | null;
      const errors = payload?.errors;
      const dtoMessage = this.extractValidationMessage(errors, 'dto');
      if (dtoMessage) {
        return dtoMessage;
      }

      const fallbackValidationMessage = this.extractFirstValidationMessage(errors);
      if (fallbackValidationMessage) {
        return fallbackValidationMessage;
      }
    }

    return 'Something went wrong.';
  }

  private extractValidationMessage(errors: Record<string, unknown> | undefined, key: string): string | null {
    if (!errors || !(key in errors)) {
      return null;
    }

    const value = errors[key];
    if (Array.isArray(value) && value.length > 0) {
      return String(value[0]);
    }

    return typeof value === 'string' ? value : null;
  }

  private extractFirstValidationMessage(errors: Record<string, unknown> | undefined): string | null {
    if (!errors) {
      return null;
    }

    for (const key of Object.keys(errors)) {
      const value = errors[key];
      if (Array.isArray(value) && value.length > 0) {
        return String(value[0]);
      }
      if (typeof value === 'string' && value.trim() !== '') {
        return value;
      }
    }

    return null;
  }
}
