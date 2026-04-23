import { Component } from '@angular/core';
import { SearchCriteriaComponent } from "./components/search-criteria/search-criteria.component";
import { InformationFooterComponent } from "./components/information-footer/information-footer.component";
import { CaselistComponent } from "./components/case-list/case-list.component";
import { CreateCaseDialogComponent } from "./components/create-case-dialog/create-case-dialog.component";
@Component({
  selector: 'app-patient-list-page',
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
  imports: [SearchCriteriaComponent, CaselistComponent, InformationFooterComponent, CreateCaseDialogComponent],
})
export class PatientListComponent {
  createCaseDialogOpen = false;

  openCreateCaseDialog(): void {
    this.createCaseDialogOpen = true;
  }

  closeCreateCaseDialog(): void {
    this.createCaseDialogOpen = false;
  }
}
