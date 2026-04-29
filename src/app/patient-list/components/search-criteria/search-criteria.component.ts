import { Component, HostListener } from '@angular/core';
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
  readonly bloodGroupOptions: string[] = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  readonly regLocationIdOptions: string[] = ['0', '101', '102'];
  readonly regLocationOptions: string[] = ['All', 'Main Reception', 'Emergency Desk'];
  readonly centerIdOptions: any[] = [
    {
      "id": 1,
      "name": "Default"
    },
    {
      "id": 3,
      "name": "FinalTest"
    },
    {
      "id": 1001,
      "name": "Main Lab"
    },
    {
      "id": 2,
      "name": "Test3"
    },
    {
      "id": 15000,
      "name": "Testing Center"
    }
  ];
  readonly centerOptions: any[] = [
    {
      "id": 1,
      "name": "Default"
    },
    {
      "id": 3,
      "name": "FinalTest"
    },
    {
      "id": 1001,
      "name": "Main Lab"
    },
    {
      "id": 2,
      "name": "Test3"
    },
    {
      "id": 15000,
      "name": "Testing Center"
    }
  ];
  readonly doctorIdOptions: any[] = [
    {
      "id": 6,
      "code": "DEF",
      "name": "Default Doctor"
    },
    {
      "id": 8,
      "code": "@Code",
      "name": "Default Doctor"
    },
    {
      "id": 9,
      "code": "DEF9",
      "name": "Default Doctor"
    },
    {
      "id": 1,
      "code": "XXX",
      "name": "RESPECTED DOCTOR."
    }
  ];
  readonly doctorOptions: any[] = [
    {
      "id": 6,
      "code": "DEF",
      "name": "Default Doctor"
    },
    {
      "id": 8,
      "code": "@Code",
      "name": "Default Doctor"
    },
    {
      "id": 9,
      "code": "DEF9",
      "name": "Default Doctor"
    },
    {
      "id": 1,
      "code": "XXX",
      "name": "RESPECTED DOCTOR."
    }
  ];
  readonly userOptions: { value: string; label: string }[] = [
    { value: '', label: 'All' },
    { value: 'front-desk', label: 'Front Desk' },
    { value: 'emergency', label: 'Emergency' },
    { value: 'billing', label: 'Billing' },
  ];

  criteria: PatientSearchCriteriaModel;
  isSexOpen = false;
  isBloodGroupOpen = false;
  isRegLocationIdOpen = false;
  isRegLocationOpen = false;
  isCenterIdOpen = false;
  isCenterOpen = false;
  isDoctorIdOpen = false;
  isDoctorOpen = false;
  filteredRegLocationIdOptions: string[] = [...this.regLocationIdOptions];
  filteredRegLocationOptions: string[] = [...this.regLocationOptions];
  filteredCenterIdOptions: string[] = [...this.centerIdOptions];
  filteredCenterOptions: string[] = [...this.centerOptions];
  filteredDoctorIdOptions: string[] = [...this.doctorIdOptions];
  filteredDoctorOptions: string[] = [...this.doctorOptions];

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
    this.filteredRegLocationIdOptions = [...this.regLocationIdOptions];
    this.filteredRegLocationOptions = [...this.regLocationOptions];
    this.filteredCenterIdOptions = [...this.centerIdOptions.map((option) => option.id.toString())];
    this.filteredCenterOptions = [...this.centerOptions.map((option) => option.name)];
    this.filteredDoctorIdOptions = [...this.doctorIdOptions.map((option) => option.id.toString())];
    this.filteredDoctorOptions = [...this.doctorOptions.map((option) => option.name)];
    this.closeAllDropdowns();
  }

  toggleRegLocationIdInput(): void {
    // this.onRegLocationIdChange(this.criteria.regLocationId);
    this.closeAllDropdowns();
    this.isRegLocationIdOpen = true;
  }

  toggleRegLocationInput(): void {
    // this.onRegLocationChange(this.criteria.regLocationName);
    this.closeAllDropdowns();
    this.isRegLocationOpen = true;
  }

  toggleCenterIdInput(): void {
    // this.onCenterIdChange(this.criteria.centerId);
    this.closeAllDropdowns();
    this.isCenterIdOpen = true;
  }

  toggleCenterInput(): void {
    // this.onCenterChange(this.criteria.centerName);
    this.closeAllDropdowns();
    this.isCenterOpen = true;
  }

  toggleDoctorIdInput(): void {
    // this.onDoctorIdChange(this.criteria.doctorId);
    this.closeAllDropdowns();
    this.isDoctorIdOpen = true;
  }

  toggleDoctorInput(): void {
    // this.onDoctorChange(this.criteria.doctorName);
    this.closeAllDropdowns();
    this.isDoctorOpen = true;
  }

  selectRegLocationId(option: string): void {
    this.onRegLocationIdChange(option);
    this.isRegLocationIdOpen = false;
  }

  selectRegLocation(option: string): void {
    this.onRegLocationChange(option);
    this.isRegLocationOpen = false;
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

  // onRegLocationIdChange(value: string): void {
  //   this.criteria.regLocationId = value;
  //   this.filteredRegLocationIdOptions = this.filterOptions(this.regLocationIdOptions, value);
  // }

  // onRegLocationChange(value: string): void {
  //   this.criteria.regLocationName = value;
  //   this.filteredRegLocationOptions = this.filterOptions(this.regLocationOptions, value);
  // }

  onCenterIdChange(value: string): void {
    this.criteria.registrationCenter = value;
    this.filteredCenterIdOptions = this.filterOptions(this.centerIdOptions, value);
  }

  onCenterChange(value: string): void {
    this.criteria.centerName = value;
    this.filteredCenterOptions = this.filterOptions(this.centerOptions, value);
  }

  onDoctorIdChange(value: string): void {
    this.criteria.doctorId = value;
    this.filteredDoctorIdOptions = this.filterOptions(this.doctorIdOptions, value);
  }

  onDoctorChange(value: string): void {
    this.criteria.doctorName = value;
    this.filteredDoctorOptions = this.filterOptions(this.doctorOptions, value);
  }

  // selectCaseType(type: 'bank' | 'corporate'): void {
  //   this.criteria.bankCases = type === 'bank';
  //   this.criteria.corporate = type === 'corporate';
  // }

  toggleSexInput(): void {
    this.closeAllDropdowns();
    this.isSexOpen = true;
  }

  selectSex(option: string): void {
    this.criteria.sex = option;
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
    this.isRegLocationIdOpen = false;
    this.isRegLocationOpen = false;
    this.isCenterIdOpen = false;
    this.isCenterOpen = false;
    this.isDoctorIdOpen = false;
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
}


