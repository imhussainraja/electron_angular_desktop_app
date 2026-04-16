import { Component } from '@angular/core';
import { SearchCriteriaComponent } from "./components/search-criteria/search-criteria.component";
import { InformationFooterComponent } from "./components/information-footer/information-footer.component";
import { CaselistComponent } from "./components/case-list/case-list.component";
@Component({
  selector: 'app-patient-list-page',
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
  imports: [SearchCriteriaComponent, CaselistComponent, InformationFooterComponent],
})
export class PatientListComponent {}
