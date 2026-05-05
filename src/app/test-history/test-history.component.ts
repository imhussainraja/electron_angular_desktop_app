import { Component } from '@angular/core';
import { TestHistorySearchComponent } from './components/test-history-search/test-history-search.component';
import { TestHistoryService } from './test-history.service';
import { TreeTableComponent } from '../shared/components/tree-table/tree-table.component';
import { TreeTableAction } from '../shared/components/tree-table/tree-table.model';

@Component({
  selector: 'app-test-history',
  providers: [TestHistoryService],
  imports: [TestHistorySearchComponent, TreeTableComponent],
  templateUrl: './test-history.component.html',
  styleUrl: './test-history.component.css',
})
export class TestHistoryComponent {
  actions: TreeTableAction[] = [];

  constructor(public readonly testHistoryService: TestHistoryService) {}
}
