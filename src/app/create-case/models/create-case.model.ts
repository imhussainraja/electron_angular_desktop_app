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
