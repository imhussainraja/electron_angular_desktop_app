import { Component } from '@angular/core';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { SearchCriteriaComponent } from './components/search-criteria/search-criteria.component';

@Component({
  selector: 'app-create-case',
  imports: [SearchCriteriaComponent, PatientListComponent],
  templateUrl: './create-case.component.html',
  styleUrl: './create-case.component.css',
})
export class CreateCaseComponent {}
