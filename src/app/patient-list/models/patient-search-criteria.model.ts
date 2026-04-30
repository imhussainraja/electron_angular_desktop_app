export interface PatientSearchCriteriaModel {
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
  bankCases: boolean;
  caseRegLocation: number;
  consultantID: number;
  referenceID: number;
  caseRegFromDate: string;
  caseRegToDate: string;
  caseRegFilterByDate: boolean;
  userName: string;
  mrNo: string;
  cabgNo: string;
  userID: number;
  cardNumber: string;
  page: number;
  pageSize: number;
}

function formatApiDateTime(date: Date): string {
  return date.toISOString();
}

export class PatientSearchCriteria implements PatientSearchCriteriaModel {
  patientNumber: string = '';
  patientName: string = '';
  sex: number = 3;
  bloodGroup: string = 'All';
  phone: string = '';
  nic: string = '';
  registrationCenter: number = 0;

  registrationDateFrom: string = new Date().toISOString().split('T')[0];
  registrationDateTo: string = new Date().toISOString().split('T')[0];
  filterByDate: boolean = false;

  caseNumber: string = '';
  bankCases: boolean = false;
  caseRegLocation: number = 1001;
  consultantID: number = 0;
  referenceID: number = 0;

  caseRegFromDate: string = (() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return formatApiDateTime(d);
  })();

  caseRegToDate: string = (() => {
    const d = new Date();
    d.setHours(23, 59, 0, 0);
    return formatApiDateTime(d);
  })();

  caseRegFilterByDate: boolean = true;

  userName: string = '';
  mrNo: string = '';
  cabgNo: string = '';
  userID: number = 0;
  cardNumber: string = '';

  page: number = 0;
  pageSize: number = 0;

  constructor(init?: Partial<PatientSearchCriteriaModel>) {
    Object.assign(this, init);
  }
}

export interface PatientSearchListItemApiModel {
  patientID: number;
  patientNumber: string;
  patientName: string;
  familyCard: boolean;
  ageSex: string;
  phone: string;
  cardNumber: string | null;
  caseID: number;
  caseNumber: string;
  caseRegistrationDate: string;
  caseRegistrationLocation: string;
  totalAmount: number;
  discount: number;
  less: number;
  net: number;
  paid: number;
  due: number;
  dueReceived: number;
  bankDueReceived: number;
  bankPaid: number;
  createdBy: string;
  createdDate: string;
  medicalRecordNo: string | null;
  cabgNo: string;
  canDueReceive: boolean;
  receivePayment: boolean;
  allowCashierMenu: boolean;
  allowFamilyCard: boolean;
  allowPatientMapping: boolean;
  centerID: number;
}

export interface PatientSearchListDataApiModel {
  items: PatientSearchListItemApiModel[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface PatientSearchListResponseApiModel {
  success: boolean;
  data: PatientSearchListDataApiModel | null;
  message: string | null;
  errors: unknown;
}
