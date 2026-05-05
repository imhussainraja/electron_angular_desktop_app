import { Component, HostListener, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import {
  CreateCaseDetailApiModel,
  tableDataModel,
  TestRateApiModel,
  TestRateResponseItemApiModel,
  TestRatesResponseApiModel,
} from '../../models/create-case.model';
import { LocalStorageService } from '../../../shared/services/local-storage.service';
import { DateTimeFormatService } from '../../../shared/services/date-time-format.service';

interface TestRateOptionModel extends TestRateApiModel {
  code: string;
  name: string;
}

@Component({
  selector: 'app-test-information',
  imports: [FormsModule],
  templateUrl: './test-information.component.html',
  styleUrl: './test-information.component.css',
})
export class TestInformationComponent implements OnInit {
  private readonly testRatesStorageKey = 'create-case-test-rates';

  testInfo: tableDataModel = this.createEmptyTestInfo();
  dataSource: tableDataModel[] = [];
  testRates: TestRateOptionModel[] = [];
  filteredTestRates: TestRateOptionModel[] = [];
  testNameInput = '';
  isTestNameOpen = false;

  constructor(
    private readonly createCaseService: CreateCaseService,
    private readonly localStorageService: LocalStorageService,
    public readonly dateTimeFormatService: DateTimeFormatService,
  ) {}

  ngOnInit(): void {
    const cachedTestRates = this.localStorageService.extract<any>(this.testRatesStorageKey);

    if (Array.isArray(cachedTestRates) && cachedTestRates.length > 0) {
      this.setTestRates(cachedTestRates as TestRateOptionModel[]);
      this.syncFromPayload();
      return;
    }

    this.createCaseService.getTestRates(1, 1, 0, 1001).subscribe({
      next: (response) => {
        const apiRates = this.extractTestRates(response);
        this.localStorageService.store(this.testRatesStorageKey, apiRates);
        this.setTestRates(apiRates);
        this.syncFromPayload();
      },
    });
  }

  addTestRow(selectedTestId?: number): void {
    const selectedOption = this.findTestRateById(selectedTestId ?? this.testInfo.id);
    if (!selectedOption) {
      return;
    }

    const parsedRate = Number.parseFloat(this.testInfo.rate || selectedOption.rate.toString());
    const row: tableDataModel = {
      id: selectedOption.id,
      testCode: selectedOption.code,
      testName: selectedOption.name,
      testDay: this.testInfo.testDay || selectedOption.reportDate || '',
      rate: Number.isFinite(parsedRate) ? parsedRate.toString() : selectedOption.rate.toString(),
      reportingDate: this.testInfo.reportingDate || this.getCurrentIsoDateTime(),
    };

    this.dataSource = [row, ...this.dataSource];
    this.createCaseService.createCasePayloadModel.details = [
      this.mapRowToDetail(row),
      ...this.createCaseService.createCasePayloadModel.details,
    ];
    this.testInfo = this.createEmptyTestInfo();
    this.testNameInput = '';
    this.filteredTestRates = [...this.testRates];
    this.createCaseService.calculatePayment();
  }

  toggleTestNameInput(): void {
    this.closeAllDropdowns();
    this.isTestNameOpen = true;
  }

  selectTestRate(option: TestRateOptionModel): void {
    this.testNameInput = option.Name;
    this.isTestNameOpen = false;
    this.filteredTestRates = [option];

    this.testInfo = {
      ...this.testInfo,
      id: option.id,
      testCode: option.code,
      testName: option.name,
      rate: option.rate.toString(),
      testDay: option.reportDate || '',
      reportingDate: this.testInfo.reportingDate || this.getCurrentIsoDateTime(),
    };
  }

  onReportingDateChange(value: string): void {
    const isoDateValue = this.dateTimeFormatService.toIsoUtcString(value);
    this.testInfo = {
      ...this.testInfo,
      reportingDate: isoDateValue || this.getCurrentIsoDateTime(),
    };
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

  trackByTestRow(index: number, row: tableDataModel): string {
    return `${row.id}-${row.testCode}-${row.testName}-${index}`;
  }

  removeTestRow(index: number): void {
    if (index < 0 || index >= this.dataSource.length) {
      return;
    }
    this.dataSource = this.dataSource.filter((_, rowIndex) => rowIndex !== index);
    this.createCaseService.createCasePayloadModel.details =
      this.createCaseService.createCasePayloadModel.details.filter((_, rowIndex) => rowIndex !== index);
    this.createCaseService.calculatePayment();
  }


  toNumber(value: string): number {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  private setTestRates(rates: any[]): void {
    const reshapedRates = this.reshapeTestRatesForDropdown(rates);
    this.testRates = reshapedRates;
    this.filteredTestRates = [...reshapedRates];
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

  private mapRowToDetail(row: tableDataModel): CreateCaseDetailApiModel {
    const resolvedTestId = Number.isFinite(row.id) && row.id > 0 ? row.id : 0;

    return {
      testId: resolvedTestId,
      testName: row.testName,
      rate: this.toNumber(row.rate),
      testStatus: 0,
      conductedAt: 1001,
      reportingDate: row.reportingDate || this.getCurrentIsoDateTime(),
      createdBy: this.createCaseService.createCasePayloadModel.createdBy || 'admin',
      status: true,
      templateId: 4,
      comments: null,
      isDelayed: false,
      conductedBy: '',
      approvedBy: null,
      externalSystemDetailId: null,
      syncDateTime: null,
      instrument: null,
      outsource: null,
    };
  }

  private closeAllDropdowns(): void {
    this.isTestNameOpen = false;
  }

  private closeDropdownsIfOutside(target: EventTarget | null): void {
    if (!(target instanceof Element) || !target.closest('[data-dropdown]')) {
      this.closeAllDropdowns();
    }
  }

  private filterTestRatesByRegex(query: string): TestRateOptionModel[] {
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

  private findTestRateById(id: number): TestRateOptionModel | undefined {
    const normalizedId = Number(id);
    if (!Number.isFinite(normalizedId) || normalizedId <= 0) {
      return undefined;
    }
    return this.testRates.find((option) => option.id === normalizedId);
  }

  private reshapeTestRatesForDropdown(items: any[]): TestRateOptionModel[] {
    const options: TestRateOptionModel[] = [];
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

  private createEmptyTestInfo(): tableDataModel {
    return {
      id: 0,
      testCode: '',
      testName: '',
      testDay: '',
      rate: '',
      reportingDate: this.getCurrentIsoDateTime(),
    };
  }

  private getCurrentIsoDateTime(): string {
    return new Date().toISOString();
  }

  syncFromPayload(): void {
    const details = Array.isArray(this.createCaseService.createCasePayloadModel.details)
      ? this.createCaseService.createCasePayloadModel.details
      : [];

    this.dataSource = details.map((detail) => {
      const option = this.findTestRateById(detail.testId);
      return {
        id: detail.testId,
        testCode: option?.code || detail.testId.toString(),
        testName: detail.testName || option?.name || '',
        testDay: option?.reportDate || '',
        rate: this.toNumber(String(detail.rate)).toString(),
        reportingDate: detail.reportingDate || this.getCurrentIsoDateTime(),
      };
    });
  }
}
