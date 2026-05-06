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

export interface CreateCasePaymentApiModel {
  method: number;
  type: number;
  amount: number;
  cno: string;
  description: string;
  createdBy: string;
  centerId: number;
}

export interface CreateCaseInfoApiModel {
  caseId: number;
  server: string;
  clientIp: string;
  clientName: string;
  userId: number;
}

export interface CreateCasePayloadApiModel {
  id: number;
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
  caseNumber: string;
  patientId: number | null;
  patientName: string;
  createdDate: string;
  modifiedDate: string;
  status: boolean;
  alertSent: boolean;
  withoutHistory: unknown | null;
  details: Array<
    CreateCaseDetailApiModel & {
      id: number;
      caseId: number;
      createdDate: string;
      modifiedDate: string;
    }
  >;
  payments: Array<
    CreateCasePaymentApiModel & {
      id: number;
      caseId: number;
      dated: string;
      createdDate: string;
      modifiedDate: string;
    }
  >;
}

export class CreateCasePayload implements CreateCasePayloadApiModel {
  id: number = 0;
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
  caseId: number;
  patientId: number | null;
  CaseNumber: string;
  patientNumber: string;
  registrationDate: string;
  medicalRecordNo: string;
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
