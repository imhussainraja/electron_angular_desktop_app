export interface TestHistorySearchCriteriaModel {
  patientNumber: string;
  patientName: string;
  sex: number;
  bloodGroup: string;
  phone: string;
  nic: string;
  registrationCenter: number;
  registrationDateFrom: string;
  registrationDateTo: string;
  filterByDate: boolean;
  caseNumber: string;
  testCodeFrom: string;
  testCodeTo: string;
  testName: string;
  testStatus: string;
  caseReglocation: number;
  consultantID: number;
  referenceID: number;
  caseRegFromdate: string;
  caseRegToDate: string;
  caseRegFilterByDate: boolean;
  pageNumber: number;
  pageSize: number;
  diagonosis: string;
  specimen: string;
  biopsyNo: string;
  cs: string;
  mrNo: string;
  cabgNo: string;
  isSpecialCase: boolean;
  tableName: string;
  criticalResult: boolean;
}

export class TestHistorySearchCriteria implements TestHistorySearchCriteriaModel {
  patientNumber: string = '';
  patientName: string = '';
  sex: number = 3;
  bloodGroup: string = '';
  phone: string = '';
  nic: string = '';
  registrationCenter: number = 0;
  registrationDateFrom: string = new Date().toISOString();
  registrationDateTo: string = new Date().toISOString();
  filterByDate: boolean = false;
  caseNumber: string = '';
  testCodeFrom: string = '';
  testCodeTo: string = '';
  testName: string = '';
  testStatus: string = '-4';
  caseReglocation: number = 0;
  consultantID: number = 0;
  referenceID: number = 0;
  caseRegFromdate: string = (() => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 2);
    return date.toISOString();
  })();
  caseRegToDate: string = new Date().toISOString();
  caseRegFilterByDate: boolean = true;
  pageNumber: number = 1;
  pageSize: number = 50;
  diagonosis: string = '';
  specimen: string = '';
  biopsyNo: string = '';
  cs: string = '';
  mrNo: string = '';
  cabgNo: string = '';
  isSpecialCase: boolean = false;
  tableName: string = '';
  criticalResult: boolean = false;

  constructor(init?: Partial<TestHistorySearchCriteriaModel>) {
    Object.assign(this, init);
  }
}
