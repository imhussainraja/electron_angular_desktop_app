import { Injectable } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { GlobalHttpService } from '../shared/services/global-http.service';
import {
  ApiResponseModel,
  CaseInformationApiModel,
  TestRateResponseItemApiModel,
  TestRatesResponseApiModel,
  CreateCasePayloadApiModel,
  CreateCasePayload,
  PatientInformationHeaderInputModel,
} from './models/create-case.model';
import { ToastService, ToastType } from '../shared/services/toast.service';

@Injectable({
  providedIn: 'root',
})
export class CreateCaseService {
  public totalTests = 0;
  public createCasePayloadModel: CreateCasePayloadApiModel = new CreateCasePayload();
  public paymentInformation : PatientInformationHeaderInputModel = new PatientInformationHeaderInputModel();
  public editingCaseId: number | null = null;

  constructor(private readonly globalHttpService: GlobalHttpService, private readonly toastService: ToastService) {
  }

  calculatePayment(): void {
    const payload = this.createCasePayloadModel;
    const details = Array.isArray(payload.details) ? payload.details : [];

    this.totalTests = details.length;

    let totalAmount = 0;
    for (const detail of details) {
      totalAmount += this.toNumber(detail?.rate);
    }

    payload.totalAmount = Math.round(totalAmount);

    const discountPercent = Math.round(this.toNumber(payload.discount));
    const discountAmount = Math.round((payload.totalAmount * discountPercent) / 100);
    payload.less = Math.round(this.toNumber(payload.less));
    payload.netAmount = payload.totalAmount - discountAmount - payload.less;
    if (payload.netAmount < 0) {
      payload.netAmount = 0;
    }

    payload.paidAmount = Math.round(this.toNumber(payload.paidAmount));
    payload.due = payload.netAmount - payload.paidAmount;

    if (payload.due < 0) {
      payload.due = 0;
    }
  }

  createCase(): Observable<boolean> {
    return this.globalHttpService
      .post<any>(
        '/api/cases',
        this.createCasePayloadModel,
      )
      .pipe(
        map(() => {
          this.toastService.showToast('Case created successfully', 'Success', ToastType.success);
          return true;
        }),
        catchError(() => {
          return of(false);
        }),
      );
  }

  updateCase(caseId: number): Observable<boolean> {
    return this.globalHttpService
      .put<any>(
        `/api/cases/${caseId}`,
        this.createCasePayloadModel,
      )
      .pipe(
        map(() => {
          this.toastService.showToast('Case updated successfully', 'Success', ToastType.success);
          return true;
        }),
        catchError(() => {
          return of(false);
        }),
      );
  }

  getCaseInformation(caseId: number): Observable<CaseInformationApiModel | null> {
    return this.globalHttpService
      .get<ApiResponseModel<CaseInformationApiModel>>(
        `/api/cases/${caseId}`,
      )
      .pipe(
        map((response) => {
          if (!response?.success || !response.data) {
            return null;
          }

          return response.data;
        }),
        catchError(() => {
          this.toastService.showToast('Failed to load case information', 'Error', ToastType.danger);
          return of(null);
        }),
      );
  }

  getTestRates(
    referenceId: number,
    rateTypeId: number,
    gender: number,
    centerId: number,
  ): Observable<TestRatesResponseApiModel | TestRateResponseItemApiModel[]> {
    return this.globalHttpService.get<
      TestRatesResponseApiModel | TestRateResponseItemApiModel[]
    >(
      '/api/tests/rates',
      {
        params: {
          referenceId,
          rateTypeId,
          gender,
          centerId,
        },
      },
    );
  }

  private toNumber(value: unknown): number {
    const numericValue = Number(value);
    return Number.isFinite(numericValue) ? numericValue : 0;
  }

}
