import { Component, OnInit } from '@angular/core';
import { SearchCriteriaComponent } from './components/patient-list-search/search-criteria.component';
import { InformationFooterComponent } from './components/information-footer/information-footer.component';
import { TreeTableComponent } from '../shared/components/tree-table/tree-table.component';
import { DialogBoxComponent } from '../shared/components/ui/dialog-box/dialog-box.component';
import { CreateCaseComponent } from '../create-case/create-case.component';
import {
  GenericColumnType,
  GenericTreeTableNode,
  TreeTableAction,
  TreeTableActionEvent,
} from '../shared/components/tree-table/tree-table.model';
import { PatientListService } from './patient-list.service';
import { PatientInformationHeaderInputModel } from '../create-case/models/create-case.model';
import { CaseFormMode } from '../create-case/create-case.component';

@Component({
  selector: 'app-patient-list-page',
  providers : [PatientListService],
  templateUrl: './patient-list.component.html',
  styleUrl: './patient-list.component.css',
  imports: [
    SearchCriteriaComponent,
    InformationFooterComponent,
    DialogBoxComponent,
    CreateCaseComponent,
    TreeTableComponent,
  ],
})
export class PatientListComponent implements OnInit {
  patientInformation : PatientInformationHeaderInputModel = new PatientInformationHeaderInputModel();
  createCaseDialogOpen = false;
  caseFormMode: CaseFormMode = 'create';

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

  constructor(public readonly patientListService: PatientListService) {}

  ngOnInit(): void {
    // this.patientListService.searchPatients();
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
    this.caseFormMode = 'create';
    if (parent) {
      console.log('Patient ID for new case:', parent['patientID']);
      this.patientInformation = {
        ...this.patientInformation,
        patientId: parent['patientID'] ?? null,
        name: parent['patientName'] ?? '',
        ageSex: parent['ageSex'] ?? '',
        phone: parent['phone'] ?? '',
        caseId: parent['caseID'] ?? 0,
        CaseNumber: parent['caseNumber'] ?? '',
        patientNumber: parent['patientNumber'] ?? '',
      };
    }

    this.openCreateCaseDialog();
  }

  editCase(parent: Record<string, any>): void {
    console.log('Edit Case:', parent);
    console.log('Case ID:', parent['caseID']);
    this.caseFormMode = 'edit';

    if (parent) {
      this.patientInformation = {
        ...this.patientInformation,
        patientId: parent['patientID'] ?? null,
        name: parent['patientName'] ?? '',
        ageSex: parent['ageSex'] ?? '',
        phone: parent['phone'] ?? '',
        caseId: parent['caseID'] ?? 0,
        CaseNumber: parent['caseNumber'] ?? '',
        patientNumber: parent['patientNumber'] ?? '',
      };
    }

    this.openCreateCaseDialog();
  }

  printSlip(parent: Record<string, any>): void {
    console.log('Print Slip:', parent);
  }

  editTest(child: Record<string, any>, parent: Record<string, any>): void {
    console.log('Edit Test:', child);
    console.log('Parent Case:', parent);
    console.log('Case Detail ID:', child['caseDetailID']);
  }

  printTest(child: Record<string, any>, parent: Record<string, any>): void {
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
