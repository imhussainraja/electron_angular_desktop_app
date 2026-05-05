import { Component, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TestHistoryService } from '../../test-history.service';
import { TestHistorySearchCriteriaModel } from '../../models/test-history.model';
import { DateTimeFormatService } from '../../../shared/services/date-time-format.service';
import { CreateCaseService } from '../../../create-case/create-case.service';
import {
  TestRateApiModel,
  TestRateResponseItemApiModel,
  TestRatesResponseApiModel,
} from '../../../create-case/models/create-case.model';
import { LocalStorageService } from '../../../shared/services/local-storage.service';

interface TestNameOptionModel extends TestRateApiModel {
  code: string;
  name: string;
}

@Component({
  selector: 'app-test-history-search',
  imports: [FormsModule],
  templateUrl: './test-history-search.component.html',
  styleUrl: './test-history-search.component.css',
})

export class TestHistorySearchComponent implements OnInit {
  private readonly testRatesStorageKey = 'create-case-test-rates';
  private readonly centerLookupOptions: Array<{ id: number; name: string }> = [
    { id: 0, name: 'All' },
    { id: 1, name: 'Default' },
    { id: 1001, name: 'Main Lab' },
    { id: 15000, name: 'Testing Center' },
  ];

  private readonly consultantLookupOptions: Array<{ id: number; name: string }> = [
    { id: 0, name: 'All' },
    { id: 6, name: 'Default Doctor' },
    { id: 8, name: 'Default Doctor' },
    { id: 1, name: 'RESPECTED DOCTOR.' },
  ];

  private readonly referenceLookupOptions: Array<{ id: number; name: string }> = [
    { id: 0, name: 'All' },
    { id: 4, name: 'Default' },
    { id: 7, name: 'Default' },
    { id: 1, name: 'Self.' },
  ];

  private readonly sexLookupOptions: Array<{ id: number; name: string }> = [
    { id: 3, name: 'All' },
    { id: 1, name: 'Male' },
    { id: 2, name: 'Female' },
  ];

  private readonly testStatusLookupOptions: Array<{ id: string; name: string }> = [
    { id: '0', name: 'Pending' },
    { id: '-2', name: 'Registered' },
    { id: '0', name: 'Dispatched' },
    { id: '1', name: 'Received Sample' },
    { id: '5', name: 'Test Delayed' },
    { id: '6', name: 'Conducted' },
    { id: '7', name: 'Approved Report' },
  ];

  readonly sexOptions: string[] = this.sexLookupOptions.map((option) => option.name);
  readonly bloodGroupOptions: string[] = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  readonly testStatusOptions: string[] = this.testStatusLookupOptions.map((option) => option.name);

  readonly centerIdOptions: string[] = this.centerLookupOptions.map((option) => option.id.toString());
  readonly centerNameOptions: string[] = this.centerLookupOptions.map((option) => option.name);
  readonly consultantIdOptions: string[] = this.consultantLookupOptions.map((option) => option.id.toString());
  readonly consultantNameOptions: string[] = this.consultantLookupOptions.map((option) => option.name);
  readonly referenceIdOptions: string[] = this.referenceLookupOptions.map((option) => option.id.toString());
  readonly referenceNameOptions: string[] = this.referenceLookupOptions.map((option) => option.name);

  criteria: TestHistorySearchCriteriaModel;

  isSexOpen = false;
  isBloodGroupOpen = false;
  isTestStatusOpen = false;
  isRegistrationCenterIdOpen = false;
  isRegistrationCenterNameOpen = false;
  isCaseCenterIdOpen = false;
  isCaseCenterNameOpen = false;
  isConsultantIdOpen = false;
  isConsultantNameOpen = false;
  isReferenceIdOpen = false;
  isReferenceNameOpen = false;
  isTestNameOpen = false;

  filteredRegistrationCenterIdOptions: string[] = [...this.centerIdOptions];
  filteredRegistrationCenterNameOptions: string[] = [...this.centerNameOptions];
  filteredCaseCenterIdOptions: string[] = [...this.centerIdOptions];
  filteredCaseCenterNameOptions: string[] = [...this.centerNameOptions];
  filteredConsultantIdOptions: string[] = [...this.consultantIdOptions];
  filteredConsultantNameOptions: string[] = [...this.consultantNameOptions];
  filteredReferenceIdOptions: string[] = [...this.referenceIdOptions];
  filteredReferenceNameOptions: string[] = [...this.referenceNameOptions];
  filteredTestNameOptions: TestNameOptionModel[] = [];

  registrationCenterIdInput = '';
  registrationCenterNameInput = '';
  caseCenterIdInput = '';
  caseCenterNameInput = '';
  consultantIdInput = '';
  consultantNameInput = '';
  referenceIdInput = '';
  referenceNameInput = '';
  testNameInput = '';
  sexInput = 'All';
  bloodGroupInput = 'All';
  testStatusInput = 'All';
  testNameOptions: TestNameOptionModel[] = [];

  constructor(
    private readonly testHistoryService: TestHistoryService,
    public readonly dateTimeFormatService: DateTimeFormatService,
    private readonly createCaseService: CreateCaseService,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.criteria = { ...this.testHistoryService.testHistorySearchCriteria };
    this.syncAllLookupInputsFromCriteria();
  }

  ngOnInit(): void {
    const cachedTestRates = this.localStorageService.extract<any>(this.testRatesStorageKey);

    if (Array.isArray(cachedTestRates) && cachedTestRates.length > 0) {
      this.setTestNameOptions(cachedTestRates as TestNameOptionModel[]);
      return;
    }

    this.createCaseService.getTestRates(1, 1, 0, 1001).subscribe({
      next: (response) => {
        const apiRates = this.extractTestRates(response);
        this.localStorageService.store(this.testRatesStorageKey, apiRates);
        this.setTestNameOptions(apiRates);
      },
    });
  }

  search(): void {
    this.testHistoryService.setTestHistorySearchCriteria(this.criteria);
    this.criteria = { ...this.testHistoryService.testHistorySearchCriteria };
    this.syncAllLookupInputsFromCriteria();
  }

  reset(): void {
    this.testHistoryService.resetTestHistorySearchCriteria();
    this.criteria = { ...this.testHistoryService.testHistorySearchCriteria };

    this.filteredRegistrationCenterIdOptions = [...this.centerIdOptions];
    this.filteredRegistrationCenterNameOptions = [...this.centerNameOptions];
    this.filteredCaseCenterIdOptions = [...this.centerIdOptions];
    this.filteredCaseCenterNameOptions = [...this.centerNameOptions];
    this.filteredConsultantIdOptions = [...this.consultantIdOptions];
    this.filteredConsultantNameOptions = [...this.consultantNameOptions];
    this.filteredReferenceIdOptions = [...this.referenceIdOptions];
    this.filteredReferenceNameOptions = [...this.referenceNameOptions];

    this.syncAllLookupInputsFromCriteria();
    this.closeAllDropdowns();
  }

  toggleSexInput(): void {
    this.closeAllDropdowns();
    this.isSexOpen = true;
  }

  toggleBloodGroupInput(): void {
    this.closeAllDropdowns();
    this.isBloodGroupOpen = true;
  }

  toggleTestStatusInput(): void {
    this.closeAllDropdowns();
    this.isTestStatusOpen = true;
  }

  selectSex(option: string): void {
    this.sexInput = option;
    this.criteria.sex = this.sexLookupOptions.find((opt) => opt.name === option)?.id ?? 3;
    this.isSexOpen = false;
  }

  selectBloodGroup(option: string): void {
    this.bloodGroupInput = option;
    this.criteria.bloodGroup = option === 'All' ? '' : option;
    this.isBloodGroupOpen = false;
  }

  selectTestStatus(option: string): void {
    this.testStatusInput = option;
    this.criteria.testStatus = this.testStatusLookupOptions.find((opt) => opt.name === option)?.id ?? '-4';
    this.isTestStatusOpen = false;
  }

  toggleRegistrationCenterIdInput(): void {
    this.closeAllDropdowns();
    this.isRegistrationCenterIdOpen = true;
  }

  toggleRegistrationCenterNameInput(): void {
    this.closeAllDropdowns();
    this.isRegistrationCenterNameOpen = true;
  }

  toggleCaseCenterIdInput(): void {
    this.closeAllDropdowns();
    this.isCaseCenterIdOpen = true;
  }

  toggleCaseCenterNameInput(): void {
    this.closeAllDropdowns();
    this.isCaseCenterNameOpen = true;
  }

  toggleConsultantIdInput(): void {
    this.closeAllDropdowns();
    this.isConsultantIdOpen = true;
  }

  toggleConsultantNameInput(): void {
    this.closeAllDropdowns();
    this.isConsultantNameOpen = true;
  }

  toggleReferenceIdInput(): void {
    this.closeAllDropdowns();
    this.isReferenceIdOpen = true;
  }

  toggleReferenceNameInput(): void {
    this.closeAllDropdowns();
    this.isReferenceNameOpen = true;
  }

  toggleTestNameInput(): void {
    this.closeAllDropdowns();
    this.isTestNameOpen = true;
  }

  selectRegistrationCenterId(option: string): void {
    this.onRegistrationCenterIdChange(option);
    this.isRegistrationCenterIdOpen = false;
  }

  selectRegistrationCenterName(option: string): void {
    this.onRegistrationCenterNameChange(option);
    this.isRegistrationCenterNameOpen = false;
  }

  selectCaseCenterId(option: string): void {
    this.onCaseCenterIdChange(option);
    this.isCaseCenterIdOpen = false;
  }

  selectCaseCenterName(option: string): void {
    this.onCaseCenterNameChange(option);
    this.isCaseCenterNameOpen = false;
  }

  selectConsultantId(option: string): void {
    this.onConsultantIdChange(option);
    this.isConsultantIdOpen = false;
  }

  selectConsultantName(option: string): void {
    this.onConsultantNameChange(option);
    this.isConsultantNameOpen = false;
  }

  selectReferenceId(option: string): void {
    this.onReferenceIdChange(option);
    this.isReferenceIdOpen = false;
  }

  selectReferenceName(option: string): void {
    this.onReferenceNameChange(option);
    this.isReferenceNameOpen = false;
  }

  selectTestName(option: TestNameOptionModel): void {
    this.testNameInput = option.Name;
    this.criteria.testName = option.name;
    this.filteredTestNameOptions = [option];
    this.isTestNameOpen = false;
  }

  onRegistrationCenterIdChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.registrationCenterIdInput = value;
    this.filteredRegistrationCenterIdOptions = this.filterOptions(this.centerIdOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.registrationCenterIdInput = exactMatch.id.toString();
      this.registrationCenterNameInput = exactMatch.name;
      this.filteredRegistrationCenterIdOptions = [exactMatch.id.toString()];
      this.filteredRegistrationCenterNameOptions = [exactMatch.name];
      this.criteria.registrationCenter = exactMatch.id;
      return;
    }

    this.filteredRegistrationCenterNameOptions = this.centerLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.criteria.registrationCenter = 0;
  }

  onRegistrationCenterNameChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.registrationCenterNameInput = value;
    this.filteredRegistrationCenterNameOptions = this.filterOptions(this.centerNameOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.registrationCenterNameInput = exactMatch.name;
      this.registrationCenterIdInput = exactMatch.id.toString();
      this.filteredRegistrationCenterNameOptions = [exactMatch.name];
      this.filteredRegistrationCenterIdOptions = [exactMatch.id.toString()];
      this.criteria.registrationCenter = exactMatch.id;
      return;
    }

    this.filteredRegistrationCenterIdOptions = this.centerLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.criteria.registrationCenter = 0;
  }

  onCaseCenterIdChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.caseCenterIdInput = value;
    this.filteredCaseCenterIdOptions = this.filterOptions(this.centerIdOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.caseCenterIdInput = exactMatch.id.toString();
      this.caseCenterNameInput = exactMatch.name;
      this.filteredCaseCenterIdOptions = [exactMatch.id.toString()];
      this.filteredCaseCenterNameOptions = [exactMatch.name];
      this.criteria.caseReglocation = exactMatch.id;
      return;
    }

    this.filteredCaseCenterNameOptions = this.centerLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.criteria.caseReglocation = 0;
  }

  onCaseCenterNameChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.caseCenterNameInput = value;
    this.filteredCaseCenterNameOptions = this.filterOptions(this.centerNameOptions, value);

    const exactMatch = this.centerLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.caseCenterNameInput = exactMatch.name;
      this.caseCenterIdInput = exactMatch.id.toString();
      this.filteredCaseCenterNameOptions = [exactMatch.name];
      this.filteredCaseCenterIdOptions = [exactMatch.id.toString()];
      this.criteria.caseReglocation = exactMatch.id;
      return;
    }

    this.filteredCaseCenterIdOptions = this.centerLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.criteria.caseReglocation = 0;
  }

  onConsultantIdChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.consultantIdInput = value;
    this.filteredConsultantIdOptions = this.filterOptions(this.consultantIdOptions, value);

    const exactMatch = this.consultantLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.consultantIdInput = exactMatch.id.toString();
      this.consultantNameInput = exactMatch.name;
      this.filteredConsultantIdOptions = [exactMatch.id.toString()];
      this.filteredConsultantNameOptions = [exactMatch.name];
      this.criteria.consultantID = exactMatch.id;
      return;
    }

    this.filteredConsultantNameOptions = this.consultantLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.criteria.consultantID = 0;
  }

  onConsultantNameChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.consultantNameInput = value;
    this.filteredConsultantNameOptions = this.filterOptions(this.consultantNameOptions, value);

    const exactMatch = this.consultantLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.consultantNameInput = exactMatch.name;
      this.consultantIdInput = exactMatch.id.toString();
      this.filteredConsultantNameOptions = [exactMatch.name];
      this.filteredConsultantIdOptions = [exactMatch.id.toString()];
      this.criteria.consultantID = exactMatch.id;
      return;
    }

    this.filteredConsultantIdOptions = this.consultantLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.criteria.consultantID = 0;
  }

  onReferenceIdChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.referenceIdInput = value;
    this.filteredReferenceIdOptions = this.filterOptions(this.referenceIdOptions, value);

    const exactMatch = this.referenceLookupOptions.find((option) => option.id.toString().toLowerCase() === normalized);
    if (exactMatch) {
      this.referenceIdInput = exactMatch.id.toString();
      this.referenceNameInput = exactMatch.name;
      this.filteredReferenceIdOptions = [exactMatch.id.toString()];
      this.filteredReferenceNameOptions = [exactMatch.name];
      this.criteria.referenceID = exactMatch.id;
      return;
    }

    this.filteredReferenceNameOptions = this.referenceLookupOptions
      .filter((option) => option.id.toString().toLowerCase().includes(normalized))
      .map((option) => option.name);
    this.criteria.referenceID = 0;
  }

  onReferenceNameChange(value: string): void {
    const normalized = value.trim().toLowerCase();
    this.referenceNameInput = value;
    this.filteredReferenceNameOptions = this.filterOptions(this.referenceNameOptions, value);

    const exactMatch = this.referenceLookupOptions.find((option) => option.name.toLowerCase() === normalized);
    if (exactMatch) {
      this.referenceNameInput = exactMatch.name;
      this.referenceIdInput = exactMatch.id.toString();
      this.filteredReferenceNameOptions = [exactMatch.name];
      this.filteredReferenceIdOptions = [exactMatch.id.toString()];
      this.criteria.referenceID = exactMatch.id;
      return;
    }

    this.filteredReferenceIdOptions = this.referenceLookupOptions
      .filter((option) => option.name.toLowerCase().includes(normalized))
      .map((option) => option.id.toString());
    this.criteria.referenceID = 0;
  }

  onTestNameChange(value: string): void {
    this.testNameInput = value;
    this.criteria.testName = value;
    this.filteredTestNameOptions = this.filterTestNamesByRegex(value);
    this.isTestNameOpen = true;
  }

  toDateInputValue(value: string): string {
    const localDateTimeValue = this.dateTimeFormatService.toDateTimeLocalValue(value);
    return localDateTimeValue ? localDateTimeValue.split('T')[0] : '';
  }

  setDateField(
    field: 'registrationDateFrom' | 'registrationDateTo' | 'caseRegFromdate' | 'caseRegToDate',
    value: string,
    asEndOfDay: boolean,
  ): void {
    if (!value) {
      this.criteria[field] = '';
      return;
    }

    const time = asEndOfDay ? '23:59' : '00:00';
    this.criteria[field] = this.dateTimeFormatService.toIsoUtcString(`${value}T${time}`);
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
    this.isSexOpen = false;
    this.isBloodGroupOpen = false;
    this.isTestStatusOpen = false;
    this.isRegistrationCenterIdOpen = false;
    this.isRegistrationCenterNameOpen = false;
    this.isCaseCenterIdOpen = false;
    this.isCaseCenterNameOpen = false;
    this.isConsultantIdOpen = false;
    this.isConsultantNameOpen = false;
    this.isReferenceIdOpen = false;
    this.isReferenceNameOpen = false;
    this.isTestNameOpen = false;
  }

  private syncAllLookupInputsFromCriteria(): void {
    this.onRegistrationCenterIdChange(this.criteria.registrationCenter.toString());
    this.onCaseCenterIdChange(this.criteria.caseReglocation.toString());
    this.onConsultantIdChange(this.criteria.consultantID.toString());
    this.onReferenceIdChange(this.criteria.referenceID.toString());

    this.sexInput = this.sexLookupOptions.find((option) => option.id === this.criteria.sex)?.name ?? 'All';
    this.bloodGroupInput = this.criteria.bloodGroup || 'All';
    this.testStatusInput =
      this.testStatusLookupOptions.find((option) => option.id === this.criteria.testStatus)?.name ?? 'All';
    this.testNameInput = this.criteria.testName;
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

  private setTestNameOptions(rates: any[]): void {
    const reshapedRates = this.reshapeTestRatesForDropdown(rates);
    this.testNameOptions = reshapedRates;
    this.filteredTestNameOptions = this.filterTestNamesByRegex(this.testNameInput);
  }

  private extractTestRates(
    response: TestRatesResponseApiModel | TestRateResponseItemApiModel[],
  ): TestRateResponseItemApiModel[] {
    let sourceItems: TestRateResponseItemApiModel[] = [];

    if (Array.isArray(response)) {
      sourceItems = response;
    }

    if (!Array.isArray(response) && Array.isArray(response.data) && sourceItems.length === 0) {
      sourceItems = response.data;
    }

    return sourceItems;
  }

  private reshapeTestRatesForDropdown(items: any[]): TestNameOptionModel[] {
    const options: TestNameOptionModel[] = [];
    for (const rawItem of items) {
      const item = rawItem || {};
      const id = item.id;
      if (!id) {
        continue;
      }

      let code = (item.code || '').toString().trim();
      let name = (item.name || '').toString().trim();
      const displayName = (item.Name || `${code}-${name}`).toString().trim();

      if (!displayName) {
        continue;
      }

      if (!code || !name) {
        const separatorIndex = displayName.indexOf('-');
        if (separatorIndex > -1) {
          code = displayName.slice(0, separatorIndex).trim();
          name = displayName.slice(separatorIndex + 1).trim();
        }
      }

      if (!code || !name) {
        continue;
      }

      options.push({
        id,
        code,
        name,
        Name: displayName,
        rate: item.rate ?? 0,
        reportDate: (item.reportDate || '').toString(),
      });
    }

    return options;
  }

  private filterTestNamesByRegex(query: string): TestNameOptionModel[] {
    const normalized = query.trim();
    if (normalized === '') {
      return [...this.testNameOptions];
    }

    try {
      const regex = new RegExp(normalized, 'i');
      return this.testNameOptions.filter((option) => regex.test(option.Name));
    } catch {
      return this.testNameOptions.filter((option) =>
        option.Name.toLowerCase().includes(normalized.toLowerCase()),
      );
    }
  }
}
