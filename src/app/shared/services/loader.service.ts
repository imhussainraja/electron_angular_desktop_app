import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoaderService {
  private activeRequests = 0;
  private readonly isLoadingSubject = new BehaviorSubject<boolean>(false);
  readonly isLoading$: Observable<boolean> = this.isLoadingSubject.asObservable();

  show(): void {
    this.activeRequests += 1;
    if (!this.isLoadingSubject.value) {
      this.isLoadingSubject.next(true);
    }
  }

  hide(): void {
    if (this.activeRequests > 0) {
      this.activeRequests -= 1;
    }

    if (this.activeRequests === 0 && this.isLoadingSubject.value) {
      this.isLoadingSubject.next(false);
    }
  }
}

