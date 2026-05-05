import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalHttpService } from '../shared/services/global-http.service';
import {
  TestRateResponseItemApiModel,
  TestRatesResponseApiModel,
  CreateCasePayloadApiModel,
  CreateCasePayload,
  PatientInformationHeaderInputModel,
} from './models/create-case.model';

@Injectable({
  providedIn: 'root',
})
export class CreateCaseService {
  public totalTests = 0;
  public createCasePayloadModel: CreateCasePayloadApiModel = new CreateCasePayload();
  public paymentInformation : PatientInformationHeaderInputModel = new PatientInformationHeaderInputModel();
  constructor(private readonly globalHttpService: GlobalHttpService) {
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

  createCase(): void {
    this.globalHttpService
      .post<any>(
        '/api/cases',
        this.createCasePayloadModel,
      )
      .subscribe({
        next: (response) => {
          console.log(response);
        },
        error: (e) => {
          console.error('Error creating case', e);
        },
      });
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
