import { Component } from '@angular/core';
import { SearchCriteriaComponent } from "./components/search-criteria/search-criteria.component";
import { InformationFooterComponent } from "./components/information-footer/information-footer.component";
import { CaselistComponent } from "./components/case-list/case-list.component";
import { CreateCaseDialogComponent } from "./components/create-case-dialog/create-case-dialog.component";
import { TreeTableComponent } from '../shared/components/tree-table/tree-table.component';
import {
  GenericColumnType,
  GenericTreeTableNode,
  TreeTableAction,
  TreeTableActionEvent,
} from '../shared/components/tree-table/tree-table.model';

import {
  CaseApiRow,
  TestApiRow
} from './models/patient-search-criteria.model';
@Component({
  selector: 'app-patient-list-page',
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
  imports: [SearchCriteriaComponent, CaselistComponent, InformationFooterComponent, CreateCaseDialogComponent, TreeTableComponent],
})
export class PatientListComponent {
  tableRows: GenericTreeTableNode[] = [];
  hiddenColumns: string[] = [];
  createCaseDialogOpen = false;
  columnLabels: Record<string, string> = {
    patientNumber: 'Patient #',
    patientName: 'Patient Name',
    ageSex: 'Age/Sex',
    mobile: 'Mobile',
    caseNumber: 'Case #',
    registrationDate: 'Reg. Date',
    centerName: 'Center',
    totalTests: 'Total Tests',
    testCode: 'Test Code',
    testName: 'Test Name',
    status: 'Status',
    comments: 'Comments',
    isPrinted: 'Printed',
  };
  actions: TreeTableAction[] = [
    {
      id: 'newCase',
      label: 'New Case',
      showOn: 'parent',
    },
    {
      id: 'editCase',
      label: 'Edit Case',
      showOn: 'parent',
    },
    {
      id: 'printSlip',
      label: 'Print Slip',
      showOn: 'parent',
    },
    {
      id: 'editTest',
      label: 'Edit Test',
      showOn: 'child',
    },
    {
      id: 'printTest',
      label: 'Print Test',
      showOn: 'child',
    },
    {
      id: 'delete',
      label: 'Delete',
      danger: true,
      showOn: 'both',
    },
  ];

  columnOrder: string[] = [
    'patientNumber',
    'patientName',
    'ageSex',
    'mobile',
    'caseNumber',
    'registrationDate',
    'centerName',
    'totalTests',
    'testCode',
    'testName',
    'status',
    'comments',
    'isPrinted',
  ];

  columnTypes: Record<string, GenericColumnType> = {
    registrationDate: 'date',
    isPrinted: 'checkbox',
  };
  constructor() {
    const apiResponse: CaseApiRow[] = [
      {
        caseID: 3,
        patientID: 3,
        patientNumber: '1001-24-00003',
        patientName: null,
        ageSex: null,
        bloodGroup: null,
        mobile: '',
        caseNumber: null,
        registrationDate: '0001-01-01T00:00:00',
        centerName: 'Main Lab',
        tests: [
          {
            caseID: 3,
            caseDetailID: 9,
            testCode: null,
            testName: 'Heamoglobin (Hb)',
            status: 'Approved Report',
            comments: null,
            testStatus: 7,
            templateId: 4,
            conductedAt: 1001,
            isPrinted: false,
          },
          {
            caseID: 3,
            caseDetailID: 7,
            testCode: null,
            testName: 'WBC Count (TLC)',
            status: 'Approved Report',
            comments: null,
            testStatus: 7,
            templateId: 4,
            conductedAt: 1001,
            isPrinted: false,
          },
          {
            caseID: 3,
            caseDetailID: 6,
            testCode: null,
            testName: 'Lipid Profile',
            status: 'Received Sample',
            comments: null,
            testStatus: 1,
            templateId: 4,
            conductedAt: 1001,
            isPrinted: false,
          },
        ],
      },
      {
        caseID: 4,
        patientID: 4,
        patientNumber: '1001-24-00004',
        patientName: null,
        ageSex: null,
        bloodGroup: null,
        mobile: '',
        caseNumber: null,
        registrationDate: '0001-01-01T00:00:00',
        centerName: 'Main Lab',
        tests: [
          {
            caseID: 4,
            caseDetailID: 10,
            testCode: null,
            testName: 'Blood Glucose (Fasting)',
            status: 'Approved Report',
            comments: null,
            testStatus: 7,
            templateId: 56,
            conductedAt: 1001,
            isPrinted: false,
          },
        ],
      },
    ];

    this.tableRows = this.mapCasesToTreeTable(apiResponse);
  }

  mapCasesToTreeTable(apiRows: CaseApiRow[]): GenericTreeTableNode[] {
    return apiRows.map((item) => ({
      id: item.caseID,

      parent: {
        caseID: item.caseID,
        patientID: item.patientID,
        patientNumber: item.patientNumber || '-',
        patientName: item.patientName || '-',
        ageSex: item.ageSex || '-',
        mobile: item.mobile || '-',
        caseNumber: item.caseNumber || '-',
        registrationDate: item.registrationDate,
        centerName: item.centerName || '-',
        totalTests: `${item.tests?.length || 0} Test(s)`,
      },

      children: (item.tests || []).map((test) => ({
        caseID: test.caseID,
        caseDetailID: test.caseDetailID,
        testCode: test.testCode || '-',
        testName: test.testName || '-',
        status: test.status || '-',
        comments: test.comments || '',
        testStatus: test.testStatus,
        templateId: test.templateId,
        conductedAt: test.conductedAt,
        isPrinted: test.isPrinted,
      })),
    }));
  }

  onTableAction(event: TreeTableActionEvent): void {
    switch (event.actionId) {
      case 'newCase':
        this.newCase(event.parent);
        break;

      case 'editCase':
        this.editCase(event.parent);
        break;

      case 'printSlip':
        this.printSlip(event.parent);
        break;

      case 'editTest':
        if (event.child) {
          this.editTest(event.child, event.parent);
        }
        break;

      case 'printTest':
        if (event.child) {
          this.printTest(event.child, event.parent);
        }
        break;

      case 'delete':
        if (event.rowType === 'parent') {
          this.deleteCase(event.parent);
        } else if (event.child) {
          this.deleteTest(event.child);
        }
        break;
    }
  }

  newCase(parent: Record<string, any>): void {
    console.log('New Case:', parent);
  }

  editCase(parent: Record<string, any>): void {
    console.log('Edit Case:', parent);
    console.log('Case ID:', parent['caseID']);
  }

  printSlip(parent: Record<string, any>): void {
    console.log('Print Slip:', parent);
  }

  editTest(
    child: Record<string, any>,
    parent: Record<string, any>,
  ): void {
    console.log('Edit Test:', child);
    console.log('Parent Case:', parent);
    console.log('Case Detail ID:', child['caseDetailID']);
  }

  printTest(
    child: Record<string, any>,
    parent: Record<string, any>,
  ): void {
    console.log('Print Test:', child);
    console.log('Parent:', parent);
  }

  deleteCase(parent: Record<string, any>): void {
    console.log('Delete Case:', parent);
  }

  deleteTest(child: Record<string, any>): void {
    console.log('Delete Test:', child);
  }

  openCreateCaseDialog(): void {
    this.createCaseDialogOpen = true;
  }

  closeCreateCaseDialog(): void {
    this.createCaseDialogOpen = false;
  }
}
