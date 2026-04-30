import { Component, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import {
  CreateCaseDetailApiModel,
  TestRateApiModel,
  TestRateResponseItemApiModel,
  TestRatesResponseApiModel,
  TestInformationModel,
  TestInformationRowModel,
} from '../../models/create-case.model';
import { LocalStorageService } from '../../../shared/services/local-storage.service';

@Component({
  selector: 'app-test-information',
  imports: [FormsModule],
  templateUrl: './test-information.component.html',
  styleUrl: './test-information.component.css',
})
export class TestInformationComponent implements OnInit {
  private readonly testRatesStorageKey = 'create-case-test-rates';
  testInfo: TestInformationModel;
  dataSource: TestInformationRowModel[] = [];
  testRates: TestRateApiModel[] = [];
  filteredTestRates: TestRateApiModel[] = [];
  testNameInput = '';
  isTestNameOpen = false;

  constructor(
    private readonly createCaseService: CreateCaseService,
    private readonly localStorageService: LocalStorageService,
  ) {
    const testInformation = this.createCaseService.createCaseData.testInformation;
    this.testInfo = {
      ...testInformation,
      testRows: [...testInformation.testRows],
    };
    this.dataSource = [...this.testInfo.testRows];
    if (this.testInfo.testCode.trim() !== '' || this.testInfo.testName.trim() !== '') {
      this.testNameInput = `${this.testInfo.testCode}-${this.testInfo.testName}`;
    }
  }

  ngOnInit(): void {
    const cachedTestRates = this.localStorageService.extract<
      Array< TestRateApiModel | (Partial<TestRateResponseItemApiModel> & { Name?: string })>
    >(
      this.testRatesStorageKey,
    );

    if (Array.isArray(cachedTestRates) && cachedTestRates.length > 0) {
      const normalizedCachedRates = this.normalizeCachedTestRates(cachedTestRates);
      this.testRates = normalizedCachedRates;
      this.filteredTestRates = [...normalizedCachedRates];
      return;
    }

    this.createCaseService.getTestRates(1, 1, 0, 1001).subscribe({
      next: (response) => {
        const mappedRates = this.extractTestRates(response);
        this.testRates = mappedRates;
        this.filteredTestRates = [...mappedRates];
        this.localStorageService.store(this.testRatesStorageKey, mappedRates);
      },
    });
  }

  syncTestInformation(): void {
    this.createCaseService.setTestInformation(this.testInfo);
    const testInformation = this.createCaseService.createCaseData.testInformation;
    this.testInfo = {
      ...testInformation,
      testRows: [...testInformation.testRows],
    };
    this.dataSource = [...this.testInfo.testRows];
  }

  addTestRow(): void {
    const testCode = this.testInfo.testCode.trim();
    const testName = this.testInfo.testName.trim();

    if (testCode === '' || testName === '') {
      return;
    }

    const parsedRate = Number.parseFloat(this.testInfo.rate);
    const row: TestInformationRowModel = {
      testCode,
      testName,
      rate: Number.isFinite(parsedRate) ? parsedRate : 0,
      reportingDate: this.testInfo.reportingDate,
    };
    const parsedTestId = Number.parseInt(testCode, 10);
    const detail: CreateCaseDetailApiModel = {
      testId: Number.isFinite(parsedTestId) ? parsedTestId : 0,
      testName,
      rate: row.rate,
      testStatus: 0,
      conductedAt: 0,
      reportingDate: row.reportingDate,
      createdBy: this.createCaseService.createCasePayloadModel.createdBy || 'admin',
      status: true,
      templateId: 0,
      comments: null,
      isDelayed: false,
      conductedBy: '',
      approvedBy: null,
      externalSystemDetailId: null,
      syncDateTime: null,
      instrument: null,
      outsource: null,
    };

    this.testInfo = {
      ...this.testInfo,
      testRows: [row, ...this.testInfo.testRows],
      testCode: '',
      testName: '',
      testDay: '',
      rate: '',
    };
    this.testNameInput = '';
    this.filteredTestRates = [...this.testRates];
    this.createCaseService.createCasePayloadModel.details = [
      detail,
      ...this.createCaseService.createCasePayloadModel.details,
    ];
    this.syncTestInformation();
  }

  toggleTestNameInput(): void {
    this.closeAllDropdowns();
    this.isTestNameOpen = true;
  }

  selectTestRate(option: TestRateApiModel): void {
    this.testNameInput = option.Name;
    this.isTestNameOpen = false;
    this.filteredTestRates = [option];

    const [testCode, ...testNameParts] = option.Name.split('-');
    this.testInfo = {
      ...this.testInfo,
      testCode: (testCode || '').trim(),
      testName: testNameParts.join('-').trim(),
      rate: option.rate.toString(),
      testDay: option.reportDate || '',
    };
    this.syncTestInformation();
  }

  onTestNameChange(value: string): void {
    this.testNameInput = value;
    this.filteredTestRates = this.filterTestRatesByRegex(value);
    this.isTestNameOpen = true;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    this.closeDropdownsIfOutside(event.target);
  }

  @HostListener('document:focusin', ['$event'])
  onDocumentFocusIn(event: FocusEvent): void {
    this.closeDropdownsIfOutside(event.target);
  }

  trackByTestRow(index: number, row: TestInformationRowModel): string {
    return `${row.testCode}-${row.testName}-${row.reportingDate}-${index}`;
  }

  removeTestRow(index: number): void {
    if (index < 0 || index >= this.dataSource.length) {
      return;
    }

    this.createCaseService.createCasePayloadModel.details =
      this.createCaseService.createCasePayloadModel.details.filter((_, rowIndex) => rowIndex !== index);

    this.testInfo = {
      ...this.testInfo,
      testRows: this.dataSource.filter((_, rowIndex) => rowIndex !== index),
    };
    this.syncTestInformation();
  }

  formatReportingDate(value: string): string {
    if (value === '') {
      return '';
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  }

  private extractTestRates(
    response: TestRatesResponseApiModel | TestRateResponseItemApiModel[],
  ): TestRateApiModel[] {
    if (Array.isArray(response)) {
      return response.map((item) => ({
        id: item.id,
        Name: `${item.code}-${item.name}`,
        rate: item.rate,
        reportDate: item.reportDate,
      }));
    }

    if (Array.isArray(response?.data)) {
      return response.data.map((item) => ({
        id: item.id,
        Name: `${item.code}-${item.name}`,
        rate: item.rate,
        reportDate: item.reportDate,
      }));
    }

    return [];
  }

  private normalizeCachedTestRates(
    cachedItems: Array<TestRateApiModel | (Partial<TestRateResponseItemApiModel> & { Name?: string })>,
  ): TestRateApiModel[] {
    return cachedItems
      .map((item) => {
        const typedItem = item as Partial<TestRateResponseItemApiModel> & {
          id?: number;
          Name?: string;
          rate?: number;
          reportDate?: string;
        };

        const id = Number(typedItem.id);
        const nameFromPair =
          (typedItem.code || typedItem.name)
            ? `${typedItem.code || ''}-${typedItem.name || ''}`.replace(/^-|-$/g, '')
            : '';
        const mergedName = (typedItem.Name || nameFromPair).trim();

        if (!Number.isFinite(id) || mergedName === '') {
          return null;
        }

        return {
          id,
          Name: mergedName,
          rate: Number.isFinite(Number(typedItem.rate)) ? Number(typedItem.rate) : 0,
          reportDate: (typedItem.reportDate || '').toString(),
        };
      })
      .filter((item): item is TestRateApiModel => item !== null);
  }

  private closeAllDropdowns(): void {
    this.isTestNameOpen = false;
  }

  private closeDropdownsIfOutside(target: EventTarget | null): void {
    if (!(target instanceof Element) || !target.closest('[data-dropdown]')) {
      this.closeAllDropdowns();
    }
  }

  private filterTestRatesByRegex(query: string): TestRateApiModel[] {
    const normalized = query.trim();
    if (normalized === '') {
      return [...this.testRates];
    }

    try {
      const regex = new RegExp(normalized, 'i');
      return this.testRates.filter((option) => regex.test(option.Name));
    } catch {
      return this.testRates.filter((option) =>
        option.Name.toLowerCase().includes(normalized.toLowerCase()),
      );
    }
  }
}
