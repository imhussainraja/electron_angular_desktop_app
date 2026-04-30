export interface PatientInformationModel {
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
  approvedBy: string;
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
  patientId: number;
  registrationLocation: number;
  destinationLocation: number;
  registrationDate: string;
  reportingDate: string;
  referenceId: number;
  referenceName: string;
  consultantId: number;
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
  details: CreateCaseDetailApiModel[];
  payments: CreateCasePaymentApiModel[];
  additionalSetting: unknown | null;
  clinicalFindings: unknown | null;
  caseInfo: CreateCaseInfoApiModel;
  paymentOnline: unknown | null;
  remarks: unknown | null;
  setting: unknown | null;
  corporatePaymentFinancial: unknown | null;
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

export function createDefaultCreateCasePayloadApiModel(): CreateCasePayloadApiModel {
  return {
    patientId: 2,
    registrationLocation: 1001,
    destinationLocation: 1001,
    registrationDate: '2026-04-24T09:00:00Z',
    reportingDate: '2026-04-25T17:00:00Z',
    referenceId: 1,
    referenceName: 'Dr Ahmed Referral',
    consultantId: 1,
    consultantName: 'Dr Salman Consultant',
    totalAmount: 1000,
    discount: 10,
    less: 100,
    netAmount: 800,
    paidAmount: 600,
    bankPaid: 0,
    due: 200,
    dueReceived: 0,
    bankDueReceived: 0,
    comments: 'Routine blood work and diabetes profile',
    completed: false,
    createdBy: 'admin',
    details: [
      {
        testId: 5,
        testName: 'Urine C/E',
        rate: 500,
        testStatus: 1,
        conductedAt: 1001,
        reportingDate: '2026-04-25T18:00:00Z',
        createdBy: 'admin',
        status: true,
        templateId: 4,
        comments: null,
        isDelayed: false,
        conductedBy: 'Lab Tech Ali',
        approvedBy: '',
        externalSystemDetailId: null,
        syncDateTime: null,
        instrument: null,
        outsource: null,
      },
    ],
    payments: [
      {
        method: 0,
        type: 0,
        amount: 600,
        cno: '',
        description: 'Paid Amount of Case',
        createdBy: 'admin',
        centerId: 1001,
      },
    ],
    additionalSetting: null,
    clinicalFindings: null,
    caseInfo: {
      caseId: 0,
      server: 'NEXUS-SRV01',
      clientIp: '192.168.1.25',
      clientName: 'FrontDesk-PC',
      userId: 1,
    },
    paymentOnline: null,
    remarks: null,
    setting: null,
    corporatePaymentFinancial: null,
  };
}
