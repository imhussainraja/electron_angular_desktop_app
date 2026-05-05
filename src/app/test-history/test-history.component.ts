import { Component } from '@angular/core';
import { TestHistorySearchComponent } from './components/test-history-search/test-history-search.component';
import { TestHistoryService } from './test-history.service';

@Component({
  selector: 'app-test-history',
  providers: [TestHistoryService],
  imports: [TestHistorySearchComponent],
  templateUrl: './test-history.component.html',
  styleUrl: './test-history.component.css',
})
export class TestHistoryComponent {}
