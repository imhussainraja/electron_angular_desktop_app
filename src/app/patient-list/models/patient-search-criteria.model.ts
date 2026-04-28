export interface PatientSearchCriteriaModel {
  patientNo: string;
  phone: string;
  sex: string;
  bloodGroup: string;
  mrNo: string;
  patientName: string;
  idNo: string;
  crNo: string;
  regLocationId: string;
  regLocationName: string;
  includeDate: boolean;
  includeFromDate: string;
  includeToDate: string;
  caseFromDateTime: string;
  caseToDateTime: string;
  centerId: string;
  centerName: string;
  caseNo: string;
  doctorId: string;
  doctorName: string;
  cardNo: string;
  corporate: boolean;
  advanceView: boolean;
  bankCases: boolean;
  allowColumnSorting: boolean;
  userId: string;
}

function pad(value: number): string {
  return value.toString().padStart(2, '0');
}

function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  return `${year}-${month}-${day}`;
}

function formatDateTimeInput(date: Date): string {
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

export function createDefaultPatientSearchCriteriaModel(): PatientSearchCriteriaModel {
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
  const endOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    0,
    0,
  );
  const fromDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2);
  return {
    patientNo: '',
    phone: '',
    sex: 'All',
    bloodGroup: 'All',
    mrNo: '',
    patientName: '',
    idNo: '',
    crNo: '',
    regLocationId: '0',
    regLocationName: 'All',
    includeDate: false,
    includeFromDate: formatDateInput(fromDate),
    includeToDate: formatDateInput(now),
    caseFromDateTime: formatDateTimeInput(firstDayOfMonth),
    caseToDateTime: formatDateTimeInput(endOfToday),
    centerId: '0',
    centerName: 'All',
    caseNo: '',
    doctorId: '0',
    doctorName: 'All',
    cardNo: '',
    corporate: false,
    advanceView: false,
    bankCases: false,
    allowColumnSorting: false,
    userId: '',
  };
}
  export interface CaseApiRow {
  caseID: number;
  patientID: number;
  patientNumber: string;
  patientName: string | null;
  ageSex: string | null;
  bloodGroup: string | null;
  mobile: string;
  caseNumber: string | null;
  registrationDate: string;
  centerName: string;
  tests: TestApiRow[];
}
export interface TestApiRow {
  caseID: number;
  caseDetailID: number;
  testCode: string | null;
  testName: string;
  status: string;
  comments: string | null;
  testStatus: number;
  templateId: number;
  conductedAt: number;
  isPrinted: boolean;
}


