import { Injectable } from '@angular/core';
import {
  CreateCaseModel,
  createDefaultCreateCaseModel,
  PatientInformationModel,
  PaymentInformationModel,
  TestInformationModel,
} from './models/create-case.model';

@Injectable({
  providedIn: 'root',
})
export class CreateCaseService {
  createCaseData: CreateCaseModel = createDefaultCreateCaseModel();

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
}
