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
  readonly patientCaseRows: PatientCaseRowModel[] = [
    {
      patientNo: '101-24-00620',
      patientName: 'John Smith',
      age: 67,
      sex: 'Male',
      phone: '0319-0256698',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-02T09:10',
      hasFamilyCard: false,
      address: 'Kanjor Gneen Rrc Colony',
      caseRegLocation: 'Corporate',
      totalAmount: 23000,
      rowTone: 'emerald',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Name Sterio',
      age: 44,
      sex: 'Male',
      phone: '0313-0855090',
      cardNumber: '301225334950',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-03T10:30',
      hasFamilyCard: false,
      address: 'Konnvst Chocki D Block',
      caseRegLocation: 'Center',
      totalAmount: 20000,
      rowTone: 'slate',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Geogran Mercer',
      age: 33,
      sex: 'Male',
      phone: '0319-0855090',
      cardNumber: '301225339950',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-04T08:05',
      hasFamilyCard: false,
      address: 'Rohsoschwrog Double Road',
      caseRegLocation: 'Corporate',
      totalAmount: 74000,
      rowTone: 'emerald',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Patrick Werner',
      age: 47,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-05T12:45',
      hasFamilyCard: false,
      address: 'Glow E cosizien K Gate',
      caseRegLocation: 'Center',
      totalAmount: 5000,
      rowTone: 'slate',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Patrick Werend',
      age: 37,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-06T11:15',
      hasFamilyCard: false,
      address: 'Peanian Blood Ward',
      caseRegLocation: 'Corporate',
      totalAmount: 34500,
      rowTone: 'amber',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Patrick Weresh',
      age: 41,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-07T15:00',
      hasFamilyCard: false,
      address: 'Kebman Rood Nw Block',
      caseRegLocation: 'Center',
      totalAmount: 23000,
      rowTone: 'emerald',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Patrick Weref',
      age: 37,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-08T07:40',
      hasFamilyCard: false,
      address: 'Retohoo Rood Wing',
      caseRegLocation: 'Center',
      totalAmount: 73000,
      rowTone: 'slate',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Patrick Wereu',
      age: 41,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-09T18:25',
      hasFamilyCard: false,
      address: 'Reburoshwod Delta',
      caseRegLocation: 'Corporate',
      totalAmount: 73000,
      rowTone: 'emerald',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Patrick Werr',
      age: 37,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-10T09:55',
      hasFamilyCard: false,
      address: 'Anunon Blood D One',
      caseRegLocation: 'Doctor',
      totalAmount: 3000,
      rowTone: 'slate',
    },
    {
      patientNo: '101-24-00620',
      patientName: 'Patrick Werex',
      age: 41,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-11T10:10',
      hasFamilyCard: false,
      address: 'Seelfic Cenolu Dune',
      caseRegLocation: 'Corporate',
      totalAmount: 44500,
      rowTone: 'emerald',
    },{
      patientNo: '101-24-00620',
      patientName: 'Patrick Werex',
      age: 41,
      sex: 'Male',
      phone: '0912-0130189',
      cardNumber: '',
      caseNumber: '101-24-00620',
      caseRegDateTime: '2026-04-11T10:10',
      hasFamilyCard: false,
      address: 'Seelfic Cenolu Dune',
      caseRegLocation: 'Corporate',
      totalAmount: 44500,
      rowTone: 'emerald',
    },
  ];

  setPatientSearchCriteria(criteria: PatientSearchCriteriaModel): void {
    this.patientSearchCriteria = { ...criteria };
  }

  resetPatientSearchCriteria(): void {
    this.patientSearchCriteria = createDefaultPatientSearchCriteriaModel();
  }

  getFilteredPatientCaseRows(): PatientCaseRowModel[] {
    const criteria = this.patientSearchCriteria;
    return this.patientCaseRows.filter((row) => {
      const matchesPatientNo = this.containsIgnoreCase(row.patientNo, criteria.patientNo);
      const matchesPhone = this.containsIgnoreCase(row.phone, criteria.phone);
      const matchesPatientName = this.containsIgnoreCase(row.patientName, criteria.patientName);
      const matchesCaseNo = this.containsIgnoreCase(row.caseNumber, criteria.caseNo);
      const matchesCardNo = this.containsIgnoreCase(row.cardNumber, criteria.cardNo);
      const matchesSex =
        criteria.sex === 'All' || row.sex.toLowerCase() === criteria.sex.toLowerCase();
      const matchesCorporate =
        !criteria.corporate || row.caseRegLocation.toLowerCase() === 'corporate';
      const matchesCaseDateRange = this.isWithinDateTimeRange(
        row.caseRegDateTime,
        criteria.caseFromDateTime,
        criteria.caseToDateTime,
      );
      const matchesIncludeDateRange =
        !criteria.includeDate ||
        this.isWithinDateRange(
          row.caseRegDateTime.slice(0, 10),
          criteria.includeFromDate,
          criteria.includeToDate,
        );

      return (
        matchesPatientNo &&
        matchesPhone &&
        matchesPatientName &&
        matchesCaseNo &&
        matchesCardNo &&
        matchesSex &&
        matchesCorporate &&
        matchesCaseDateRange &&
        matchesIncludeDateRange
      );
    });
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
