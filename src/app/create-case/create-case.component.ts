import { Component } from '@angular/core';
import { SearchCriteriaComponent } from './components/search-criteria/search-criteria.component';

@Component({
  selector: 'app-create-case',
  imports: [SearchCriteriaComponent],
  templateUrl: './create-case.component.html',
  styleUrl: './create-case.component.css',
})
export class CreateCaseComponent {}
