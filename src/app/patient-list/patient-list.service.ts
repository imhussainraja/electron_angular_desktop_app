import { Injectable } from '@angular/core';
import {
  createDefaultPatientSearchCriteriaModel,
  PatientSearchCriteriaModel,
} from './models/patient-search-criteria.model';

export interface PatientCaseRowModel {
  patientNo: string;
  patientName: string;
  age: number;
  sex: 'Male' | 'Female';
  phone: string;
  cardNumber: string;
  caseNumber: string;
  caseRegDateTime: string;
  hasFamilyCard: boolean;
  address: string;
  caseRegLocation: string;
  totalAmount: number;
  rowTone: 'emerald' | 'slate' | 'amber';
}

@Injectable({
  providedIn: 'root',
})
export class PatientListService {
  patientSearchCriteria: PatientSearchCriteriaModel = createDefaultPatientSearchCriteriaModel();
  readonly patientCaseRows: PatientCaseRowModel[] = []
    
  setPatientSearchCriteria(criteria: PatientSearchCriteriaModel): void {
    this.patientSearchCriteria = { ...criteria };
  }

  resetPatientSearchCriteria(): void {
    this.patientSearchCriteria = createDefaultPatientSearchCriteriaModel();
  }
  
  searchPatients(): void {
    console.log('Searching patients with criteria:', this.patientSearchCriteria);
  }



  getFilteredPatientCaseRows(): PatientCaseRowModel[] {
    const criteria = this.patientSearchCriteria;
    // return this.patientCaseRows.filter((row) => {
    //   const matchesPatientNo = this.containsIgnoreCase(row.patientNo, criteria.patientNo);
    //   const matchesPhone = this.containsIgnoreCase(row.phone, criteria.phone);
    //   const matchesPatientName = this.containsIgnoreCase(row.patientName, criteria.patientName);
    //   const matchesCaseNo = this.containsIgnoreCase(row.caseNumber, criteria.caseNo);
    //   const matchesCardNo = this.containsIgnoreCase(row.cardNumber, criteria.cardNo);
    //   const matchesSex =
    //     criteria.sex === 'All' || row.sex.toLowerCase() === criteria.sex.toLowerCase();
    //   const matchesCorporate =
    //     !criteria.corporate || row.caseRegLocation.toLowerCase() === 'corporate';
    //   const matchesCaseDateRange = this.isWithinDateTimeRange(
    //     row.caseRegDateTime,
    //     criteria.caseFromDateTime,
    //     criteria.caseToDateTime,
    //   );
    //   const matchesIncludeDateRange =
    //     !criteria.includeDate ||
    //     this.isWithinDateRange(
    //       row.caseRegDateTime.slice(0, 10),
    //       criteria.includeFromDate,
    //       criteria.includeToDate,
    //     );

    //   return (
    //     matchesPatientNo &&
    //     matchesPhone &&
    //     matchesPatientName &&
    //     matchesCaseNo &&
    //     matchesCardNo &&
    //     matchesSex &&
    //     matchesCorporate &&
    //     matchesCaseDateRange &&
    //     matchesIncludeDateRange
    //   );
    // });
    return this.patientCaseRows;
  }
  
  private containsIgnoreCase(value: string, query: string): boolean {
    const trimmedQuery = query.trim().toLowerCase();
    return trimmedQuery === '' || value.toLowerCase().includes(trimmedQuery);
  }

  private isWithinDateRange(value: string, fromDate: string, toDate: string): boolean {
    if (fromDate !== '' && value < fromDate) {
      return false;
    }
    if (toDate !== '' && value > toDate) {
      return false;
    }
    return true;
  }

  private isWithinDateTimeRange(value: string, fromDateTime: string, toDateTime: string): boolean {
    if (fromDateTime !== '' && value < fromDateTime) {
      return false;
    }
    if (toDateTime !== '' && value > toDateTime) {
      return false;
    }
    return true;
  }
}
