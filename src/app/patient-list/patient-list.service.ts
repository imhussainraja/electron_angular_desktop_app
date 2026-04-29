import { Injectable } from '@angular/core';
import {
  GenericColumnType,
  GenericTreeTableNode,
} from '../shared/components/tree-table/tree-table.model';
import { GlobalHttpService } from '../shared/services/global-http.service';
import {
  createDefaultPatientSearchCriteriaModel,
  PatientSearchListItemApiModel,
  PatientSearchListResponseApiModel,
  PatientSearchCriteriaModel,
} from './models/patient-search-criteria.model';

@Injectable({
  providedIn: 'root',
})
export class PatientListService {
  patientSearchCriteria: PatientSearchCriteriaModel =
    createDefaultPatientSearchCriteriaModel();

  readonly columnTypes: Record<string, GenericColumnType> = {
    caseRegistrationDate: 'date',
    createdDate: 'date',
    familyCard: 'checkbox',
    canDueReceive: 'checkbox',
    receivePayment: 'checkbox',
    allowCashierMenu: 'checkbox',
    allowFamilyCard: 'checkbox',
    allowPatientMapping: 'checkbox',
  };

  tableRows: GenericTreeTableNode[] = [];
  hiddenColumns: string[] = [];
  constructor(private readonly globalHttpService: GlobalHttpService) {}

  setPatientSearchCriteria(criteria: PatientSearchCriteriaModel): void {
    this.patientSearchCriteria = { ...criteria };
    this.searchPatients();
  }

  resetPatientSearchCriteria(): void {
    this.patientSearchCriteria = createDefaultPatientSearchCriteriaModel();
  }

  searchPatients(): void {
    this.globalHttpService
      .post<PatientSearchListResponseApiModel>(
        '/api/patients/search-patient-list',
        this.patientSearchCriteria,
      )
      .subscribe({
        next: (response) => {
          const apiRows = this.extractCaseRows(response);
          this.tableRows = this.mapCasesToTreeTable(apiRows);
        },
        error: () => {
          this.tableRows = [];
        },
      });
  }

  private extractCaseRows(
    response: PatientSearchListResponseApiModel,
  ): PatientSearchListItemApiModel[] {
    return response?.data?.items || [];
  }

  private mapCasesToTreeTable(
    apiRows: PatientSearchListItemApiModel[],
  ): GenericTreeTableNode[] {
    return apiRows.map((item) => ({
      id: item.caseID,
      parent: {
        caseID: item.caseID,
        patientID: item.patientID,
        patientNumber: item.patientNumber || '-',
        patientName: item.patientName || '-',
        familyCard: item.familyCard,
        ageSex: item.ageSex || '-',
        phone: item.phone?.trim() || '-',
        cardNumber: item.cardNumber || '-',
        caseNumber: item.caseNumber || '-',
        caseRegistrationDate: item.caseRegistrationDate,
        caseRegistrationLocation: item.caseRegistrationLocation || '-',
        totalAmount: item.totalAmount,
        discount: item.discount,
        less: item.less,
        net: item.net,
        paid: item.paid,
        due: item.due,
        dueReceived: item.dueReceived,
        bankDueReceived: item.bankDueReceived,
        bankPaid: item.bankPaid,
        createdBy: item.createdBy || '-',
        createdDate: item.createdDate,
        medicalRecordNo: item.medicalRecordNo || '-',
        cabgNo: item.cabgNo || '-',
        canDueReceive: item.canDueReceive,
        receivePayment: item.receivePayment,
        allowCashierMenu: item.allowCashierMenu,
        allowFamilyCard: item.allowFamilyCard,
        allowPatientMapping: item.allowPatientMapping,
        centerID: item.centerID,
      },
      children: [],
    }));
  }
}
