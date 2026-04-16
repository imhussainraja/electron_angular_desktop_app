import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientListService } from '../../patient-list.service';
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

  constructor(private readonly patientListService: PatientListService) {
    this.criteria = { ...this.patientListService.patientSearchCriteria };
  }

  search(): void {
    this.patientListService.setPatientSearchCriteria(this.criteria);
    this.criteria = { ...this.patientListService.patientSearchCriteria };
  }

  reset(): void {
    this.patientListService.resetPatientSearchCriteria();
    this.criteria = { ...this.patientListService.patientSearchCriteria };
  }
}
