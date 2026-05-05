export interface PatientInformationModel {
  patientId: number | null;
  patientNumber: string;
  registrationDate: string;
  medicalRecordNo: string;
  name: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  ageSex: string;
  address: string;
  caseIdCode: string;
  caseIdSuffix: string;
  caseDateTime: string;
  regLocationCode: string;
  regLocationName: string;
  destLocationCode: string;
  destLocationName: string;
  corporateCode: string;
  corporateName: string;
  doctorCode: string;
  doctorName: string;
  corporate2ndCode: string;
  corporate2ndName: string;
  doctor2ndCode: string;
  doctor2ndName: string;
  comments: string;
}

export interface PaymentInformationModel {
  reportingDate: string;
  paymentBy: string;
  bankPaid: boolean;
  bankPaidPhone: string;
  totalTests: number;
  discount: number;
  lessAmount: number;
  totalAmount: number;
  grandTotal: number;
  totalPaid: number;
  balance: number;
  paidAmount: number;
  bankPaidAmount: number;
  dueReceived: number;
}
export interface PatientInformationInputModel {
  patientId: number | null;
  patientNumber: string;
  registrationDate: string;
  medicalRecordNo: string;
  name: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  ageSex: string;
  address: string;
  caseIdCode: string;
  caseIdSuffix: string;
  caseDateTime: string;
  regLocationCode: string;
  regLocationName: string;
  destLocationCode: string;
  destLocationName: string;
  corporateCode: string;
  corporateName: string;
  doctorCode: string;
  doctorName: string;
  corporate2ndCode: string;
  corporate2ndName: string;
  doctor2ndCode: string;
  doctor2ndName: string;
  comments: string;
}

export interface PatientBasicInfoInputModel {
  patientId: number | null;
  patientNumber: string;
  patientName: string;
  ageSex: string;
  phone: string;
}



export interface TestInformationModel {
  testCode: string;
  testName: string;
  testDay: string;
  rate: string;
  reportingDate: string;
  testRows: TestInformationRowModel[];
}

export interface TestInformationRowModel {
  testCode: string;
  testName: string;
  rate: number;
  reportingDate: string;
}

export interface CreateCaseModel {
  patientInformation: PatientInformationModel;
  testInformation: TestInformationModel;
  paymentInformation: PaymentInformationModel;
}

export interface TestRateApiModel {
  id: number;
  Name: string;
  rate: number;
  reportDate: string;
}

export interface TestRateResponseItemApiModel {
  id: number;
  code: string;
  name: string;
  rate: number;
  reportDate: string;
}

export interface TestRatesResponseApiModel {
  success: boolean;
  data: TestRateResponseItemApiModel[] | null;
  message: string | null;
  errors: unknown;
}

export interface ApiResponseModel<T> {
  success: boolean;
  data: T | null;
  message: string | null;
  errors: unknown;
}

export interface CreateCaseDetailApiModel {
  testId: number;
  testName: string;
  rate: number;
  testStatus: number;
  conductedAt: number;
  reportingDate: string;
  createdBy: string;
  status: boolean;
  templateId: number;
  comments: string | null;
  isDelayed: boolean;
  conductedBy: string;
  approvedBy: string | null;
  externalSystemDetailId: number | null;
  syncDateTime: string | null;
  instrument: string | null;
  outsource: string | null;
}

export interface CaseDetailInformationApiModel extends CreateCaseDetailApiModel {
  id: number;
  caseId: number;
  createdDate: string;
  modifiedDate: string;
}

export interface CreateCasePaymentApiModel {
  method: number;
  type: number;
  amount: number;
  cno: string;
  description: string;
  createdBy: string;
  centerId: number;
}

export interface CasePaymentInformationApiModel extends CreateCasePaymentApiModel {
  id: number;
  caseId: number;
  dated: string;
  createdDate: string;
  modifiedDate: string;
}

export interface CreateCaseInfoApiModel {
  caseId: number;
  server: string;
  clientIp: string;
  clientName: string;
  userId: number;
}

export interface  CreateCasePayloadApiModel {
  patientId: number | null;
  registrationLocation: number | null;
  destinationLocation: number | null;
  registrationDate: string;
  reportingDate: string;
  referenceId: number | null;
  referenceName: string;
  consultantId: number | null;
  consultantName: string;
  totalAmount: number;
  discount: number;
  less: number;
  netAmount: number;
  paidAmount: number;
  bankPaid: number;
  due: number;
  dueReceived: number;
  bankDueReceived: number;
  comments: string;
  completed: boolean;
  createdBy: string;
  modifiedBy: string;
  details: CreateCaseDetailApiModel[];
  payments: CreateCasePaymentApiModel[];
  additionalSetting: unknown | null;
  clinicalFindings: unknown | null;
  caseInfo: CreateCaseInfoApiModel | null;
  paymentOnline: unknown | null;
  remarks: unknown | null;
  setting: unknown | null;
  corporatePaymentFinancial: unknown | null;
}

export interface CaseInformationApiModel extends CreateCasePayloadApiModel {
  id: number;
  caseNumber: string;
  patientId: number | null;
  patientName: string;
  createdDate: string;
  modifiedDate: string;
  status: boolean;
  alertSent: boolean;
  withoutHistory: unknown | null;
  details: CaseDetailInformationApiModel[];
  payments: CasePaymentInformationApiModel[];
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

export function createDefaultCreateCaseModel(): CreateCaseModel {
  const now = new Date();

  return {
    patientInformation: {
      patientId: null,
      patientNumber: '1001-26-33338',
      registrationDate: formatDateTimeInput(now),
      medicalRecordNo: '',
      name: 'amjid dev',
      dateOfBirth: formatDateInput(new Date(2016, 1, 20)),
      email: '',
      phone: ',254720279448',
      ageSex: '10 Year(s)/Male',
      address: '',
      caseIdCode: '0101',
      caseIdSuffix: '-14-04',
      caseDateTime: formatDateTimeInput(now),
      regLocationCode: '101',
      regLocationName: 'Testing Center',
      destLocationCode: '1001',
      destLocationName: 'DKL Central Referral Lab [1001]',
      corporateCode: 'XXX',
      corporateName: 'CASH',
      doctorCode: 'XXX',
      doctorName: 'Self X',
      corporate2ndCode: '',
      corporate2ndName: '',
      doctor2ndCode: '',
      doctor2ndName: '',
      comments: '',
    },
    testInformation: {
      testCode: '',
      testName: '',
      testDay: '',
      rate: '',
      reportingDate: formatDateTimeInput(now),
      testRows: [
        {
          testCode: '1301',
          testName: 'Haemoglobin (Hb)',
          rate: 500,
          reportingDate: '2026-04-17T08:00',
        },
        {
          testCode: '1100',
          testName: 'Urine C/E',
          rate: 400,
          reportingDate: '2026-04-16T19:40',
        },
      ],
    },
    paymentInformation: {
      reportingDate: formatDateTimeInput(now),
      paymentBy: 'Cash',
      bankPaid: false,
      bankPaidPhone: '254720279448',
      totalTests: 0,
      discount: 0,
      lessAmount: 0,
      totalAmount: 0,
      grandTotal: 0,
      totalPaid: 0,
      balance: 0,
      paidAmount: 0,
      bankPaidAmount: 0,
      dueReceived: 0,
    },
  };
}
export class CreateCasePayload implements CreateCasePayloadApiModel {
  patientId: number | null = null;
  registrationLocation: number | null = 1001;
  destinationLocation: number | null = 1001;

  registrationDate: string = new Date().toISOString();
  reportingDate: string = new Date().toISOString();

  referenceId: number | null = null;
  referenceName: string = '';
  consultantId: number | null = null;
  consultantName: string = '';

  totalAmount: number = 0;
  discount: number = 0;
  less: number = 0;
  netAmount: number = 0;

  paidAmount: number = 0;
  bankPaid: number = 0;
  due: number = 0;
  dueReceived: number = 0;
  bankDueReceived: number = 0;

  comments: string = '';
  completed: boolean = false;
  createdBy: string = 'admin';
  modifiedBy: string = 'admin';

  details: CreateCaseDetailApiModel[] = [];
  payments: CreateCasePaymentApiModel[] = [];

  additionalSetting: unknown | null = null;
  clinicalFindings: unknown | null = [];
  caseInfo: CreateCaseInfoApiModel | null = null;
  paymentOnline: unknown | null = null;
  remarks: unknown | null = [];
  setting: unknown | null = null;
  corporatePaymentFinancial: unknown | null = null;

  constructor(init?: Partial<CreateCasePayloadApiModel>) {
    Object.assign(this, init);
  }
}

export interface PatientInformationHeaderInputModel {
  caseId :number;
  patientId: number | null;
  CaseNumber: string;
  patientNumber: string;
  registrationDate: string;
  medicalRecordNo: string ;
  name: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  ageSex: string;
  address: string;
}
export class PatientInformationHeaderInputModel implements PatientInformationHeaderInputModel {
  patientId: number | null = null;
  patientNumber: string = '';
  registrationDate: string = new Date().toISOString();
  medicalRecordNo: string = '';
  name: string = '';
  dateOfBirth: string = '';
  email: string = '';
  phone: string = '';
  ageSex: string = '';
  address: string = '';
  caseId: number = 0;
  CaseNumber: string = '';
}


export interface tableDataModel {
  id: number;
  testCode: string;
  testName: string;
  rate: string;
  reportingDate: string;
  testDay?: string;
}
