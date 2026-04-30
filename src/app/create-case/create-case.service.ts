import { Injectable, input } from '@angular/core';
import { Observable } from 'rxjs';
import { GlobalHttpService } from '../shared/services/global-http.service';
import {
  CreateCaseModel,
  TestRateResponseItemApiModel,
  TestRatesResponseApiModel,
  createDefaultCreateCaseModel,
  PatientInformationModel,
  PaymentInformationModel,
  TestInformationModel,
  CreateCasePayloadApiModel,
  CreateCasePayload,
} from './models/create-case.model';

@Injectable({
  providedIn: 'root',
})
export class CreateCaseService {
  createCaseData: CreateCaseModel = createDefaultCreateCaseModel();
  public createCasePayloadModel: CreateCasePayloadApiModel = new CreateCasePayload();
  constructor(private readonly globalHttpService: GlobalHttpService) {
  }

  setPatientInformation(patientInformation: PatientInformationModel): void {
    this.createCaseData = {
      ...this.createCaseData,
      patientInformation: { ...patientInformation },
    };
  }

  setTestInformation(testInformation: TestInformationModel): void {
    this.createCaseData = {
      ...this.createCaseData,
      testInformation: { ...testInformation },
    };
  }

  setPaymentInformation(paymentInformation: PaymentInformationModel): void {
    this.createCaseData = {
      ...this.createCaseData,
      paymentInformation: { ...paymentInformation },
    };
  }

  resetCreateCaseData(): void {
    this.createCaseData = createDefaultCreateCaseModel();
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
}
