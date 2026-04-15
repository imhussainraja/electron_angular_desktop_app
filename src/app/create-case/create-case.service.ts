import { Injectable } from '@angular/core';
import {
  createDefaultPatientSearchCriteriaModel,
  PatientSearchCriteriaModel,
} from './models/patient-search-criteria.model';

@Injectable({
  providedIn: 'root',
})
export class CreateCaseService {
  patientSearchCriteria: PatientSearchCriteriaModel = createDefaultPatientSearchCriteriaModel();

  setPatientSearchCriteria(criteria: PatientSearchCriteriaModel): void {
    this.patientSearchCriteria = { ...criteria };
  }

  resetPatientSearchCriteria(): void {
    this.patientSearchCriteria = createDefaultPatientSearchCriteriaModel();
  }
}
