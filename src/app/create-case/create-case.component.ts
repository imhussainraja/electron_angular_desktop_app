import { Component,Input, OnChanges, EventEmitter, Output, OnDestroy } from '@angular/core';
import { PatientInformationComponent } from './components/patient-information/patient-information.component';
import { TestInformationComponent } from './components/test-information/test-information.component';
import { PaymentInformationComponent } from './components/payment-information/payment-information.component';
import { CommentsChargesComponent } from './components/comments-charges/comments-charges.component';
import {
  CreateCasePayload,
  CreateCasePayloadApiModel,
  PatientInformationHeaderInputModel,
} from './models/create-case.model';
import { CreateCaseService } from './create-case.service';

type CreateCaseTabId = 'test' | 'comments';
interface CreateCaseTabModel {
  id: CreateCaseTabId | 'disabled';
  label: string;
}
export type CaseFormMode = 'create' | 'edit';

@Component({
  selector: 'app-create-case',
  imports: [
    PatientInformationComponent,
    TestInformationComponent,
    PaymentInformationComponent,
    CommentsChargesComponent,
  ],
  templateUrl: './create-case.component.html',
  styleUrl: './create-case.component.css',
})
export class CreateCaseComponent implements OnChanges {
  activeTab: CreateCaseTabId = 'test';

  @Output() caseCreated = new EventEmitter<boolean>();
  @Input() patientHeaderInput: PatientInformationHeaderInputModel = new PatientInformationHeaderInputModel();
  @Input() mode: CaseFormMode = 'create';
  constructor(private createCaseService: CreateCaseService) 
  {
    if (this.mode === 'edit') {
        this.createCaseService.getCaseInformation(this.createCaseService.paymentInformation.caseId).subscribe((caseInformation) => {
          if (!caseInformation) {
            return;
          }
        });
      }
  }

  ngOnChanges(changes: any): void {
    if ('patientHeaderInput' in changes) {
      const nextValue = changes['patientHeaderInput'].currentValue as PatientInformationHeaderInputModel | null | undefined;
      if (!nextValue) {
        return;
      }
      this.createCaseService.paymentInformation = { ...nextValue };
    }
  }

  readonly tabs: CreateCaseTabModel[] = [
    { id: 'test', label: 'Test' },
    { id: 'comments', label: 'Comments/Other Charges' }
    // { id: 'disabled', label: 'Clinical Findings' },
    // { id: 'disabled', label: 'Payments' },
    // { id: 'disabled', label: 'Corporate Information' },
    // { id: 'disabled', label: 'Reference Coupons' },
    // { id: 'disabled', label: 'EMR Prescription' },
  ];

  setActiveTab(tabId: CreateCaseTabModel['id']): void {
    if (tabId === 'disabled') {
      return;
    }
    this.activeTab = tabId;
  }

  saveCase(input: any): void {
    console.log(this.createCaseService.createCasePayloadModel);
    if (this.mode === 'edit') {
      console.log('Edit mode selected. Update API call can be wired here.');
    }
    this.createCaseService.createCase().subscribe((success) => {
      if (!success) {
        return;
      }

      this.caseCreated.emit(success);
      this.createCaseService.createCasePayloadModel = new CreateCasePayload();
    });
  }

}
