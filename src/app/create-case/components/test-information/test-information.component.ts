import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import {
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
  testRates: TestRateApiModel[] = [];

  constructor(
    private readonly createCaseService: CreateCaseService,
    private readonly localStorageService: LocalStorageService,
  ) {
    const testInformation = this.createCaseService.createCaseData.testInformation;
    this.testInfo = {
      ...testInformation,
      testRows: [...testInformation.testRows],
    };
  }

  ngOnInit(): void {
    const cachedTestRates = this.localStorageService.extract<TestRateApiModel[]>(
      this.testRatesStorageKey,
    );

    if (Array.isArray(cachedTestRates) && cachedTestRates.length > 0) {
      this.testRates = cachedTestRates;
      return;
    }

    this.createCaseService.getTestRates(1, 1, 0, 1001).subscribe({
      next: (response) => {
        const mappedRates = this.extractTestRates(response);
        this.testRates = mappedRates;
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

    this.testInfo = {
      ...this.testInfo,
      testRows: [row, ...this.testInfo.testRows],
      testCode: '',
      testName: '',
      testDay: '',
      rate: '',
    };
    this.syncTestInformation();
  }

  trackByTestRow(index: number, row: TestInformationRowModel): string {
    return `${row.testCode}-${row.testName}-${row.reportingDate}-${index}`;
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
}
