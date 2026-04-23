import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import {
  TestInformationModel,
  TestInformationRowModel,
} from '../../models/create-case.model';

@Component({
  selector: 'app-test-information',
  imports: [FormsModule],
  templateUrl: './test-information.component.html',
  styleUrl: './test-information.component.css',
})
export class TestInformationComponent {
  testInfo: TestInformationModel;

  constructor(private readonly createCaseService: CreateCaseService) {
    const testInformation = this.createCaseService.createCaseData.testInformation;
    this.testInfo = {
      ...testInformation,
      testRows: [...testInformation.testRows],
    };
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
}
