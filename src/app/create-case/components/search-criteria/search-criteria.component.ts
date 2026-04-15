import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import { PatientSearchCriteriaModel } from '../../models/patient-search-criteria.model';

@Component({
  selector: 'app-search-criteria',
  imports: [FormsModule],
  templateUrl: './search-criteria.component.html',
  styleUrl: './search-criteria.component.css',
})
export class SearchCriteriaComponent {
  readonly sexOptions: string[] = ['All', 'Male', 'Female'];
  readonly userOptions: { value: string; label: string }[] = [
    { value: '', label: 'All' },
    { value: 'front-desk', label: 'Front Desk' },
    { value: 'emergency', label: 'Emergency' },
    { value: 'billing', label: 'Billing' },
  ];

  criteria: PatientSearchCriteriaModel;

  constructor(private readonly createCaseService: CreateCaseService) {
    this.criteria = { ...this.createCaseService.patientSearchCriteria };
  }

  search(): void {
    this.createCaseService.setPatientSearchCriteria(this.criteria);
    this.criteria = { ...this.createCaseService.patientSearchCriteria };
  }

  reset(): void {
    this.createCaseService.resetPatientSearchCriteria();
    this.criteria = { ...this.createCaseService.patientSearchCriteria };
  }
}
