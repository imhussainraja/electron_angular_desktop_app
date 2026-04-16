import { Component } from '@angular/core';
import { PatientListService,PatientCaseRowModel } from '../../patient-list.service';

@Component({
  selector: 'app-case-list',
  imports: [],
  templateUrl: './case-list.component.html',
  styleUrl: './case-list.component.css',
})
export class CaselistComponent {
  constructor(private readonly patientListService: PatientListService) {}

  get rows(): any {
    return this.patientListService.getFilteredPatientCaseRows();
  }

  trackByCase(index: number, row: PatientCaseRowModel): string {
    return `${row.caseNumber}-${row.patientNo}-${row.caseRegDateTime}-${index}`;
  }
}
