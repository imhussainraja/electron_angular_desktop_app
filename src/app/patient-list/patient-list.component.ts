import { Component } from '@angular/core';
import { SearchCriteriaComponent } from './components/search-criteria/search-criteria.component';
import { InformationFooterComponent } from './components/information-footer/information-footer.component';
import { PatientListComponent as PatientListTableComponent } from './components/patient-list/patient-list.component';

@Component({
  selector: 'app-patient-list-page',
  imports: [SearchCriteriaComponent, PatientListTableComponent, InformationFooterComponent],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
})
export class PatientListComponent {}
