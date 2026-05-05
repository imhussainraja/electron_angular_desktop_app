import { Injectable } from '@angular/core';
import {
  TestHistoryCaseItemApiModel,
  TestHistorySearchCriteria,
  TestHistorySearchCriteriaModel,
  TestHistorySearchResponseApiModel,
} from './models/test-history.model';
import { GlobalHttpService } from '../shared/services/global-http.service';
import { GenericTreeTableNode } from '../shared/components/tree-table/tree-table.model';

@Injectable({
  providedIn: 'root',
})
export class TestHistoryService {
  testHistorySearchCriteria: TestHistorySearchCriteriaModel = new TestHistorySearchCriteria();
  lastSearchPayload: TestHistorySearchCriteriaModel = new TestHistorySearchCriteria();
  tableRows: GenericTreeTableNode[] = [];
  hiddenColumns: string[] = [];

  constructor(private readonly globalHttpService: GlobalHttpService) {}


  setTestHistorySearchCriteria(criteria: TestHistorySearchCriteriaModel): void {
    this.testHistorySearchCriteria = { ...criteria };
    this.searchTestHistory();
  }

  resetTestHistorySearchCriteria(): void {
    this.testHistorySearchCriteria = new TestHistorySearchCriteria();
    this.tableRows = [];
  }

  searchTestHistory(): void {
    this.lastSearchPayload = { ...this.testHistorySearchCriteria };
    this.globalHttpService
      .post<TestHistorySearchResponseApiModel>(
        '/api/laboratory/test-history/search',
        this.testHistorySearchCriteria,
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
    response: TestHistorySearchResponseApiModel,
  ): TestHistoryCaseItemApiModel[] {
    return response?.data || [];
  }

  private mapCasesToTreeTable(
    apiRows: TestHistoryCaseItemApiModel[],
  ): GenericTreeTableNode[] {
    const rows: GenericTreeTableNode[] = [];

    for (const item of apiRows) {
      rows.push({
        id: item.caseID,
        parent: {
          caseID: item.caseID,
          patientID: item.patientID,
          patientNumber: this.textOrDash(item.patientNumber),
          patientName: this.textOrDash(item.patientName),
          ageSex: this.textOrDash(item.ageSex),
          bloodGroup: this.textOrDash(item.bloodGroup),
          mobile: this.textOrDash(item.mobile),
          caseNumber: this.textOrDash(item.caseNumber),
          registrationDate: item.registrationDate,
          centerName: this.textOrDash(item.centerName),
        },
        children: (item.tests || []).map((test) => ({
          caseID: test.caseID,
          caseDetailID: test.caseDetailID,
          testCode: this.textOrDash(test.testCode),
          testName: this.textOrDash(test.testName),
          status: this.textOrDash(test.status),
          comments: this.textOrDash(test.comments),
          testStatus: test.testStatus,
          templateId: test.templateId,
          conductedAt: test.conductedAt,
          isPrinted: test.isPrinted,
        })),
      });
    }

    return rows;
  }

  private textOrDash(value: string | null | undefined): string {
    const normalized = (value || '').trim();
    return normalized === '' ? '-' : normalized;
  }

}
