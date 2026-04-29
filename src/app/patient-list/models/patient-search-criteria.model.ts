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

export function createDefaultPatientSearchCriteriaModel(): PatientSearchCriteriaModel {
  const now = new Date();
  const defaultCaseFrom = new Date(now);
  const defaultCaseTo = new Date(now);
  defaultCaseFrom.setHours(0, 0, 0, 0);
  defaultCaseTo.setHours(23, 59, 0, 0);

  return {
    patientNumber: '',
    patientName: '',
    sex: 3,
    bloodGroup: 'All',
    phone: '',
    nic: '',
    registrationCenter: 0,
    registrationDateFrom: '2026-04-24T11:08:57.362Z',
    registrationDateTo: '2026-04-24T11:08:57.362Z',
    filterByDate: false,
    caseNumber: '',
    bankCases: false,
    caseRegLocation: 1001,
    consultantID: 0,
    referenceID: 0,
    caseRegFromDate: formatApiDateTime(defaultCaseFrom),
    caseRegToDate: formatApiDateTime(defaultCaseTo),
    caseRegFilterByDate: true,
    userName: '',
    mrNo: '',
    cabgNo: '',
    userID: 0,
    cardNumber: '',
    page: 0,
    pageSize: 0,
  };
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
