import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PatientListService } from '../../patient-list.service';
import { PatientSearchCriteriaModel } from '../../models/patient-search-criteria.model';
import { DateTimeFormatService } from '../../../shared/services/date-time-format.service';

@Component({
  selector: 'app-search-criteria',
  imports: [FormsModule],
  templateUrl: './search-criteria.component.html',
  styleUrl: './search-criteria.component.css',
})
export class SearchCriteriaComponent {
  private readonly centerLookupOptions: Array<{ id: number; name: string }> = [
    { id: 1, name: 'Default' },
    { id: 3, name: 'FinalTest' },
    { id: 1001, name: 'Main Lab' },
    { id: 2, name: 'eTest3' },
    { id: 15000, name: 'Testing Center' },
  ];
  private readonly doctorLookupOptions: Array<{ id: number; name: string }> = [
    { id: 6, name: 'Default Doctor' },
    { id: 8, name: 'Default Doctor' },
    { id: 9, name: 'Default Doctor' },
    { id: 1, name: 'RESPECTED DOCTOR.' },
  ];
  private readonly corporateLookupOptions: Array<{ id: number; name: string }> = [
    { id: 4, name: 'Default' },
    { id: 7, name: 'Default' },
    { id: 8, name: 'Default' },
    { id: 1, name: 'Self.' },
  ];

  private readonly sexLookupOptions: Array<{ id: number; name: string }> = [
    { id: 3, name: 'All' },
    { id: 1, name: 'Male' },
    { id: 2, name: 'Female' }
  ];


  readonly sexOptions: string[] =  this.sexLookupOptions.map((option) => option.name);
  readonly bloodGroupOptions: string[] = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  readonly centerIdOptions: string[] = this.centerLookupOptions.map((option) => option.id.toString());
  readonly centerOptions: string[] = this.centerLookupOptions.map((option) => option.name);
  readonly doctorIdOptions: string[] = this.doctorLookupOptions.map((option) => option.id.toString());
  readonly doctorOptions: string[] = this.doctorLookupOptions.map((option) => option.name);
  readonly corporateIdOptions: string[] = this.corporateLookupOptions.map((option) => option.id.toString());
  readonly corporateOptions: string[] = this.corporateLookupOptions.map((option) => option.name);


  criteria: PatientSearchCriteriaModel;
  isSexOpen = false;
  isBloodGroupOpen = false;
  isCenterIdOpen = false;
  isCenterOpen = false;
  isDoctorIdOpen = false;
  isDoctorOpen = false;
  isCorporateIdOpen = false;
  isCorporateOpen = false;
  filteredCenterIdOptions: string[] = [...this.centerIdOptions];
  filteredCenterOptions: string[] = [...this.centerOptions];
  filteredDoctorIdOptions: string[] = [...this.doctorIdOptions];
  filteredDoctorOptions: string[] = [...this.doctorOptions];
  filteredCorporateIdOptions: string[] = [...this.corporateIdOptions];
  filteredCorporateOptions: string[] = [...this.corporateOptions];
  centerIdInput = '';
  centerNameInput = '';
  doctorIdInput = '';
  doctorNameInput = '';
  corporateIdInput = '';
  corporateNameInput = '';
  sexInput = 'All';

  constructor(
    private readonly patientListService: PatientListService,
    public readonly dateTimeFormatService: DateTimeFormatService,
  ) {
    this.criteria = { ...this.patientListService.patientSearchCriteria };
    this.syncCenterInputsFromCriteria();
    this.syncDoctorInputsFromCriteria();
    this.syncCorporateInputsFromCriteria();
  }

  search(): void {
    this.patientListService.setPatientSearchCriteria(this.criteria);
    this.criteria = { ...this.patientListService.patientSearchCriteria };
    this.syncCenterInputsFromCriteria();
    this.syncDoctorInputsFromCriteria();
    this.syncCorporateInputsFromCriteria();
  }

  reset(): void {
    this.patientListService.resetPatientSearchCriteria();
    this.criteria = { ...this.patientListService.patientSearchCriteria };
    this.filteredCenterIdOptions = [...this.centerIdOptions];
    this.filteredCenterOptions = [...this.centerOptions];
    this.filteredDoctorIdOptions = [...this.doctorIdOptions];
    this.filteredDoctorOptions = [...this.doctorOptions];
    this.filteredCorporateIdOptions = [...this.corporateIdOptions];
    this.filteredCorporateOptions = [...this.corporateOptions];
    this.syncCenterInputsFromCriteria();
    this.syncDoctorInputsFromCriteria();
    this.syncCorporateInputsFromCriteria();
    this.closeAllDropdowns();
  }


  toggleCenterIdInput(): void {
    this.closeAllDropdowns();
    this.isCenterIdOpen = true;
  }

  toggleCenterInput(): void {
    this.closeAllDropdowns();
    this.isCenterOpen = true;
  }

  toggleDoctorIdInput(): void {
    this.closeAllDropdowns();
    this.isDoctorIdOpen = true;
  }

  toggleDoctorInput(): void {
    this.closeAllDropdowns();
    this.isDoctorOpen = true;
  }

  toggleCorporateIdInput(): void {
    this.closeAllDropdowns();
    this.isCorporateIdOpen = true;
  }

  toggleCorporateInput(): void {
    this.closeAllDropdowns();
    this.isCorporateOpen = true;
  }

  selectCenterId(option: string): void {
    this.onCenterIdChange(option);
    this.isCenterIdOpen = false;
  }

  selectCenter(option: string): void {
    this.onCenterChange(option);
    this.isCenterOpen = false;
  }

  selectDoctorId(option: string): void {
    this.onDoctorIdChange(option);
    this.isDoctorIdOpen = false;
  }

  selectDoctor(option: string): void {
    this.onDoctorChange(option);
    this.isDoctorOpen = false;
  }

  selectCorporateId(option: string): void {
    this.onCorporateIdChange(option);
    this.isCorporateIdOpen = false;
  }

  selectCorporate(option: string): void {
    this.onCorporateChange(option);
    this.isCorporateOpen = false;
  }

  onCenterIdChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.centerIdInput = value;
    this.filteredCenterIdOptions = this.filterOptions(this.centerIdOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.centerIdInput = exactMatch.id.toString();
      this.centerNameInput = exactMatch.name;
      this.filteredCenterIdOptions = [exactMatch.id.toString()];
      this.filteredCenterOptions = [exactMatch.name];
      this.criteria.caseRegLocation = exactMatch.id;
      return;
    }

    this.filteredCenterOptions = this.centerLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.criteria.caseRegLocation = 0;
  }

  onCenterChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.centerNameInput = value;
    this.filteredCenterOptions = this.filterOptions(this.centerOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.centerNameInput = exactMatch.name;
      this.centerIdInput = exactMatch.id.toString();
      this.filteredCenterOptions = [exactMatch.name];
      this.filteredCenterIdOptions = [exactMatch.id.toString()];
      this.criteria.caseRegLocation = exactMatch.id;
      return;
    }

    this.filteredCenterIdOptions = this.centerLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.criteria.caseRegLocation = 0;
  }

  onDoctorIdChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.doctorIdInput = value;
    this.filteredDoctorIdOptions = this.filterOptions(this.doctorIdOptions, value);

    const exactMatch = this.doctorLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.doctorIdInput = exactMatch.id.toString();
      this.doctorNameInput = exactMatch.name;
      this.filteredDoctorIdOptions = [exactMatch.id.toString()];
      this.filteredDoctorOptions = [exactMatch.name];
      this.criteria.consultantID = exactMatch.id;
      return;
    }

    this.filteredDoctorOptions = this.doctorLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.criteria.consultantID = 0;
  }

  onDoctorChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.doctorNameInput = value;
    this.filteredDoctorOptions = this.filterOptions(this.doctorOptions, value);

    const exactMatch = this.doctorLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.doctorNameInput = exactMatch.name;
      this.doctorIdInput = exactMatch.id.toString();
      this.filteredDoctorOptions = [exactMatch.name];
      this.filteredDoctorIdOptions = [exactMatch.id.toString()];
      this.criteria.consultantID = exactMatch.id;
      return;
    }

    this.filteredDoctorIdOptions = this.doctorLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.criteria.consultantID = 0;
  }

  onCorporateIdChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.corporateIdInput = value;
    this.filteredCorporateIdOptions = this.filterOptions(this.corporateIdOptions, value);

    const exactMatch = this.corporateLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.corporateIdInput = exactMatch.id.toString();
      this.corporateNameInput = exactMatch.name;
      this.filteredCorporateIdOptions = [exactMatch.id.toString()];
      this.filteredCorporateOptions = [exactMatch.name];
      this.criteria.referenceID = exactMatch.id;
      return;
    }

    this.filteredCorporateOptions = this.corporateLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.criteria.referenceID = 0;
  }

  onCorporateChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.corporateNameInput = value;
    this.filteredCorporateOptions = this.filterOptions(this.corporateOptions, value);

    const exactMatch = this.corporateLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.corporateNameInput = exactMatch.name;
      this.corporateIdInput = exactMatch.id.toString();
      this.filteredCorporateOptions = [exactMatch.name];
      this.filteredCorporateIdOptions = [exactMatch.id.toString()];
      this.criteria.referenceID = exactMatch.id;
      return;
    }

    this.filteredCorporateIdOptions = this.corporateLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.criteria.referenceID = 0;
  }


  toggleSexInput(): void {
    this.closeAllDropdowns();
    this.isSexOpen = true;
  }

  selectSex(option: string): void {
    this.criteria.sex = this.sexLookupOptions.find((opt) => opt.name === option)?.id || 3; 
    this.isSexOpen = false;
  }

  toggleBloodGroupInput(): void {
    this.closeAllDropdowns();
    this.isBloodGroupOpen = true;
  }

  selectBloodGroup(option: string): void {
    this.criteria.bloodGroup = option;
    this.isBloodGroupOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    this.closeDropdownsIfOutside(event.target);
  }

  @HostListener('document:focusin', ['$event'])
  onDocumentFocusIn(event: FocusEvent): void {
    this.closeDropdownsIfOutside(event.target);
  }

  public closeAllDropdowns(): void {
    this.isSexOpen = false;
    this.isBloodGroupOpen = false;
    this.isCenterIdOpen = false;
    this.isCenterOpen = false;
    this.isDoctorIdOpen = false;
    this.isDoctorOpen = false;
    this.isCorporateIdOpen = false;
    this.isCorporateOpen = false;
  }

  private closeDropdownsIfOutside(target: EventTarget | null): void {
    if (!(target instanceof Element) || !target.closest('[data-dropdown]')) {
      this.closeAllDropdowns();
    }
  }

  private filterOptions(options: string[], query: string): string[] {
    const normalized = query.trim().toLowerCase();
    if (normalized === '') {
      return [...options];
    }
    return options.filter((option) => option.toLowerCase().includes(normalized));
  }

  private syncCenterInputsFromCriteria(): void {
    const selectedCenter = this.centerLookupOptions.find(
      (option) => option.id === Number(this.criteria.caseRegLocation),
    );

    if (!selectedCenter) {
      this.centerIdInput = '';
      this.centerNameInput = '';
      return;
    }

    this.centerIdInput = selectedCenter.id.toString();
    this.centerNameInput = selectedCenter.name;
  }

  private syncDoctorInputsFromCriteria(): void {
    const selectedDoctor = this.doctorLookupOptions.find(
      (option) => option.id === Number(this.criteria.consultantID),
    );

    if (!selectedDoctor) {
      this.doctorIdInput = '';
      this.doctorNameInput = '';
      return;
    }

    this.doctorIdInput = selectedDoctor.id.toString();
    this.doctorNameInput = selectedDoctor.name;
  }

  private syncCorporateInputsFromCriteria(): void {
    const selectedCorporate = this.corporateLookupOptions.find(
      (option) => option.id === Number(this.criteria.referenceID),
    );

    if (!selectedCorporate) {
      this.corporateIdInput = '';
      this.corporateNameInput = '';
      return;
    }

    this.corporateIdInput = selectedCorporate.id.toString();
    this.corporateNameInput = selectedCorporate.name;
  }
}


