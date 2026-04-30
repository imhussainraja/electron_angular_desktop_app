import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import { PatientInformationModel } from '../../models/create-case.model';
import { DateTimeFormatService } from '../../../shared/services/date-time-format.service';
@Component({
  selector: 'app-patient-information',
  imports: [FormsModule],
  templateUrl: './patient-information.component.html',
  styleUrl: './patient-information.component.css',
})
export class PatientInformationComponent {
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

  readonly centerIdOptions: string[] = this.centerLookupOptions.map((option) => option.id.toString());
  readonly centerOptions: string[] = this.centerLookupOptions.map((option) => option.name);
  readonly doctorIdOptions: string[] = this.doctorLookupOptions.map((option) => option.id.toString());
  readonly doctorOptions: string[] = this.doctorLookupOptions.map((option) => option.name);
  readonly corporateIdOptions: string[] = this.corporateLookupOptions.map((option) => option.id.toString());
  readonly corporateOptions: string[] = this.corporateLookupOptions.map((option) => option.name);

  patientInfo: PatientInformationModel;

  isRegLocationCodeOpen = false;
  isRegLocationOpen = false;
  isDestLocationCodeOpen = false;
  isDestLocationOpen = false;
  isCorporateCodeOpen = false;
  isCorporateOpen = false;
  isDoctorCodeOpen = false;
  isDoctorOpen = false;

  filteredRegLocationCodeOptions: string[] = [...this.centerIdOptions];
  filteredRegLocationOptions: string[] = [...this.centerOptions];
  filteredDestLocationCodeOptions: string[] = [...this.centerIdOptions];
  filteredDestLocationOptions: string[] = [...this.centerOptions];
  filteredCorporateCodeOptions: string[] = [...this.corporateIdOptions];
  filteredCorporateOptions: string[] = [...this.corporateOptions];
  filteredDoctorCodeOptions: string[] = [...this.doctorIdOptions];
  filteredDoctorOptions: string[] = [...this.doctorOptions];

  regLocationCodeInput = '';
  regLocationNameInput = '';
  destLocationCodeInput = '';
  destLocationNameInput = '';
  corporateCodeInput = '';
  corporateNameInput = '';
  doctorCodeInput = '';
  doctorNameInput = '';

  constructor(
    public createCaseService: CreateCaseService,
    public dateTimeFormatService: DateTimeFormatService
  ) {
    this.patientInfo = this.createCaseService.createCaseData.patientInformation;
    this.syncLookupInputsFromPatientInfo();
  }

  toggleRegLocationCodeInput(): void {
    this.closeAllDropdowns();
    this.isRegLocationCodeOpen = true;
  }

  toggleRegLocationInput(): void {
    this.closeAllDropdowns();
    this.isRegLocationOpen = true;
  }

  toggleDestLocationCodeInput(): void {
    this.closeAllDropdowns();
    this.isDestLocationCodeOpen = true;
  }

  toggleDestLocationInput(): void {
    this.closeAllDropdowns();
    this.isDestLocationOpen = true;
  }

  toggleCorporateCodeInput(): void {
    this.closeAllDropdowns();
    this.isCorporateCodeOpen = true;
  }

  toggleCorporateInput(): void {
    this.closeAllDropdowns();
    this.isCorporateOpen = true;
  }

  toggleDoctorCodeInput(): void {
    this.closeAllDropdowns();
    this.isDoctorCodeOpen = true;
  }

  toggleDoctorInput(): void {
    this.closeAllDropdowns();
    this.isDoctorOpen = true;
  }

  selectRegLocationCode(option: string): void {
    this.onRegLocationCodeChange(option);
    this.isRegLocationCodeOpen = false;
  }

  selectRegLocation(option: string): void {
    this.onRegLocationChange(option);
    this.isRegLocationOpen = false;
  }

  selectDestLocationCode(option: string): void {
    this.onDestLocationCodeChange(option);
    this.isDestLocationCodeOpen = false;
  }

  selectDestLocation(option: string): void {
    this.onDestLocationChange(option);
    this.isDestLocationOpen = false;
  }

  selectCorporateCode(option: string): void {
    this.onCorporateCodeChange(option);
    this.isCorporateCodeOpen = false;
  }

  selectCorporate(option: string): void {
    this.onCorporateChange(option);
    this.isCorporateOpen = false;
  }

  selectDoctorCode(option: string): void {
    this.onDoctorCodeChange(option);
    this.isDoctorCodeOpen = false;
  }

  selectDoctor(option: string): void {
    this.onDoctorChange(option);
    this.isDoctorOpen = false;
  }

  onRegLocationCodeChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.regLocationCodeInput = value;
    this.filteredRegLocationCodeOptions = this.filterOptions(this.centerIdOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.regLocationCodeInput = exactMatch.id.toString();
      this.regLocationNameInput = exactMatch.name;
      this.filteredRegLocationCodeOptions = [exactMatch.id.toString()];
      this.filteredRegLocationOptions = [exactMatch.name];
      this.patientInfo.regLocationCode = exactMatch.id.toString();
      this.patientInfo.regLocationName = exactMatch.name;
      this.createCaseService.createCasePayloadModel.registrationLocation = exactMatch.id;
      return;
    }

    this.filteredRegLocationOptions = this.centerLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.patientInfo.regLocationCode = value;
  }

  onRegLocationChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.regLocationNameInput = value;
    this.filteredRegLocationOptions = this.filterOptions(this.centerOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.regLocationNameInput = exactMatch.name;
      this.regLocationCodeInput = exactMatch.id.toString();
      this.filteredRegLocationOptions = [exactMatch.name];
      this.filteredRegLocationCodeOptions = [exactMatch.id.toString()];
      this.patientInfo.regLocationCode = exactMatch.id.toString();
      this.patientInfo.regLocationName = exactMatch.name;
      this.createCaseService.createCasePayloadModel.registrationLocation = exactMatch.id;
      return;
    }

    this.filteredRegLocationCodeOptions = this.centerLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.patientInfo.regLocationName = value;
    this.assignPatientInfoToService();
  }

  onDestLocationCodeChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.destLocationCodeInput = value;
    this.filteredDestLocationCodeOptions = this.filterOptions(this.centerIdOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.destLocationCodeInput = exactMatch.id.toString();
      this.destLocationNameInput = exactMatch.name;
      this.filteredDestLocationCodeOptions = [exactMatch.id.toString()];
      this.filteredDestLocationOptions = [exactMatch.name];
      this.patientInfo.destLocationCode = exactMatch.id.toString();
      this.patientInfo.destLocationName = exactMatch.name;
      this.createCaseService.createCasePayloadModel.destinationLocation = exactMatch.id;
      return;
    }

    this.filteredDestLocationOptions = this.centerLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.patientInfo.destLocationCode = value;
    this.assignPatientInfoToService();
  }

  onDestLocationChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.destLocationNameInput = value;
    this.filteredDestLocationOptions = this.filterOptions(this.centerOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.destLocationNameInput = exactMatch.name;
      this.destLocationCodeInput = exactMatch.id.toString();
      this.filteredDestLocationOptions = [exactMatch.name];
      this.filteredDestLocationCodeOptions = [exactMatch.id.toString()];
      this.patientInfo.destLocationCode = exactMatch.id.toString();
      this.patientInfo.destLocationName = exactMatch.name;
      this.createCaseService.createCasePayloadModel.destinationLocation = exactMatch.id;
      return;
    }

    this.filteredDestLocationCodeOptions = this.centerLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.patientInfo.destLocationName = value;
    this.assignPatientInfoToService();
  }

  onCorporateCodeChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.corporateCodeInput = value;
    this.filteredCorporateCodeOptions = this.filterOptions(this.corporateIdOptions, value);

    const exactMatch = this.corporateLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.corporateCodeInput = exactMatch.id.toString();
      this.corporateNameInput = exactMatch.name;
      this.filteredCorporateCodeOptions = [exactMatch.id.toString()];
      this.filteredCorporateOptions = [exactMatch.name];
      this.patientInfo.corporateCode = exactMatch.id.toString();
      this.patientInfo.corporateName = exactMatch.name;

      this.createCaseService.createCasePayloadModel.referenceId = exactMatch.id;
      this.createCaseService.createCasePayloadModel.referenceName = exactMatch.name;
      
      return;
    }

    this.filteredCorporateOptions = this.corporateLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.patientInfo.corporateCode = value;
    this.assignPatientInfoToService();
  }

  onCorporateChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.corporateNameInput = value;
    this.filteredCorporateOptions = this.filterOptions(this.corporateOptions, value);

    const exactMatch = this.corporateLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.corporateNameInput = exactMatch.name;
      this.corporateCodeInput = exactMatch.id.toString();
      this.filteredCorporateOptions = [exactMatch.name];
      this.filteredCorporateCodeOptions = [exactMatch.id.toString()];
      this.patientInfo.corporateCode = exactMatch.id.toString();
      this.patientInfo.corporateName = exactMatch.name;

      this.createCaseService.createCasePayloadModel.referenceId = exactMatch.id;
      this.createCaseService.createCasePayloadModel.referenceName = exactMatch.name;
      
      return;
    }

    this.filteredCorporateCodeOptions = this.corporateLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.patientInfo.corporateName = value;
    this.assignPatientInfoToService();
  }

  onDoctorCodeChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.doctorCodeInput = value;
    this.filteredDoctorCodeOptions = this.filterOptions(this.doctorIdOptions, value);

    const exactMatch = this.doctorLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.doctorCodeInput = exactMatch.id.toString();
      this.doctorNameInput = exactMatch.name;
      this.filteredDoctorCodeOptions = [exactMatch.id.toString()];
      this.filteredDoctorOptions = [exactMatch.name];
      this.patientInfo.doctorCode = exactMatch.id.toString();
      this.patientInfo.doctorName = exactMatch.name;

      this.createCaseService.createCasePayloadModel.consultantId = exactMatch.id;
      this.createCaseService.createCasePayloadModel.consultantName = exactMatch.name;
      
      return;
    }

    this.filteredDoctorOptions = this.doctorLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.patientInfo.doctorCode = value;
    this.assignPatientInfoToService();
  }

  onDoctorChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.doctorNameInput = value;
    this.filteredDoctorOptions = this.filterOptions(this.doctorOptions, value);

    const exactMatch = this.doctorLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.doctorNameInput = exactMatch.name;
      this.doctorCodeInput = exactMatch.id.toString();
      this.filteredDoctorOptions = [exactMatch.name];
      this.filteredDoctorCodeOptions = [exactMatch.id.toString()];
      this.patientInfo.doctorCode = exactMatch.id.toString();
      this.patientInfo.doctorName = exactMatch.name;

      this.createCaseService.createCasePayloadModel.consultantId = exactMatch.id;
      this.createCaseService.createCasePayloadModel.consultantName = exactMatch.name;
     
      return;
    }

    this.filteredDoctorCodeOptions = this.doctorLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.patientInfo.doctorName = value;
    this.assignPatientInfoToService();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    this.closeDropdownsIfOutside(event.target);
  }

  @HostListener('document:focusin', ['$event'])
  onDocumentFocusIn(event: FocusEvent): void {
    this.closeDropdownsIfOutside(event.target);
  }

  closeAllDropdowns(): void {
    this.isRegLocationCodeOpen = false;
    this.isRegLocationOpen = false;
    this.isDestLocationCodeOpen = false;
    this.isDestLocationOpen = false;
    this.isCorporateCodeOpen = false;
    this.isCorporateOpen = false;
    this.isDoctorCodeOpen = false;
    this.isDoctorOpen = false;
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

  private assignPatientInfoToService(): void {
    this.createCaseService.createCaseData.patientInformation = this.patientInfo;
  }

  private syncLookupInputsFromPatientInfo(): void {
    this.syncRegLocationInputsFromPatientInfo();
    this.syncDestLocationInputsFromPatientInfo();
    this.syncCorporateInputsFromPatientInfo();
    this.syncDoctorInputsFromPatientInfo();
  }

  private syncRegLocationInputsFromPatientInfo(): void {
    const selectedLocation = this.centerLookupOptions.find(
      (option) =>
        option.id.toString() === this.patientInfo.regLocationCode ||
        option.name.toLowerCase() === this.patientInfo.regLocationName.trim().toLowerCase(),
    );

    this.regLocationCodeInput = selectedLocation?.id.toString() ?? this.patientInfo.regLocationCode;
    this.regLocationNameInput = selectedLocation?.name ?? this.patientInfo.regLocationName;
  }

  private syncDestLocationInputsFromPatientInfo(): void {
    const selectedLocation = this.centerLookupOptions.find(
      (option) =>
        option.id.toString() === this.patientInfo.destLocationCode ||
        option.name.toLowerCase() === this.patientInfo.destLocationName.trim().toLowerCase(),
    );

    this.destLocationCodeInput = selectedLocation?.id.toString() ?? this.patientInfo.destLocationCode;
    this.destLocationNameInput = selectedLocation?.name ?? this.patientInfo.destLocationName;
  }

  private syncCorporateInputsFromPatientInfo(): void {
    const selectedCorporate = this.corporateLookupOptions.find(
      (option) =>
        option.id.toString() === this.patientInfo.corporateCode ||
        option.name.toLowerCase() === this.patientInfo.corporateName.trim().toLowerCase(),
    );

    this.corporateCodeInput = selectedCorporate?.id.toString() ?? this.patientInfo.corporateCode;
    this.corporateNameInput = selectedCorporate?.name ?? this.patientInfo.corporateName;
  }

  private syncDoctorInputsFromPatientInfo(): void {
    const selectedDoctor = this.doctorLookupOptions.find(
      (option) =>
        option.id.toString() === this.patientInfo.doctorCode ||
        option.name.toLowerCase() === this.patientInfo.doctorName.trim().toLowerCase(),
    );

    this.doctorCodeInput = selectedDoctor?.id.toString() ?? this.patientInfo.doctorCode;
    this.doctorNameInput = selectedDoctor?.name ?? this.patientInfo.doctorName;
  }
}
