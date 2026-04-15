import { Component } from '@angular/core';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { SearchCriteriaComponent } from './components/search-criteria/search-criteria.component';
import { InformationFooterComponent } from './components/information-footer/information-footer.component';

@Component({
  selector: 'app-create-case',
  imports: [SearchCriteriaComponent, PatientListComponent, InformationFooterComponent],
  templateUrl: './create-case.component.html',
  styleUrl: './create-case.component.css',
})
export class CreateCaseComponent {}
