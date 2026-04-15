import { Component } from '@angular/core';
import { CreateCaseService, PatientCaseRowModel } from '../../create-case.service';

@Component({
  selector: 'app-patient-list',
  imports: [],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
})
export class PatientListComponent {
  constructor(private readonly createCaseService: CreateCaseService) {}

  get rows(): PatientCaseRowModel[] {
    return this.createCaseService.getFilteredPatientCaseRows();
  }

  trackByCase(index: number, row: PatientCaseRowModel): string {
    return `${row.caseNumber}-${row.patientNo}-${row.caseRegDateTime}-${index}`;
  }
}
