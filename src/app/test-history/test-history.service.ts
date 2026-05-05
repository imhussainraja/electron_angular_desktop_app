import { Injectable } from '@angular/core';
import {
  TestHistorySearchCriteria,
  TestHistorySearchCriteriaModel,
} from './models/test-history.model';

@Injectable({
  providedIn: 'root',
})
export class TestHistoryService {
  testHistorySearchCriteria: TestHistorySearchCriteriaModel = new TestHistorySearchCriteria();
  lastSearchPayload: TestHistorySearchCriteriaModel = new TestHistorySearchCriteria();

  setTestHistorySearchCriteria(criteria: TestHistorySearchCriteriaModel): void {
    this.testHistorySearchCriteria = { ...criteria };
    this.searchTestHistory();
  }

  resetTestHistorySearchCriteria(): void {
    this.testHistorySearchCriteria = new TestHistorySearchCriteria();
  }

  searchTestHistory(): void {
    // API integration can be added here when endpoint is finalized.
    this.lastSearchPayload = { ...this.testHistorySearchCriteria };
  }
}
