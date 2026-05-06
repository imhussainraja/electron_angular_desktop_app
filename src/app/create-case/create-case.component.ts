import { AfterViewInit, Component, Input, OnChanges, EventEmitter, Output, SimpleChanges, ViewChild } from '@angular/core';
import { PatientInformationComponent } from './components/patient-information/patient-information.component';
import { TestInformationComponent } from './components/test-information/test-information.component';
import { PaymentInformationComponent } from './components/payment-information/payment-information.component';
import { CommentsChargesComponent } from './components/comments-charges/comments-charges.component';
import {
  CaseInformationApiModel,
  CreateCasePayload,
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
export class CreateCaseComponent implements OnChanges, AfterViewInit {
  activeTab: CreateCaseTabId = 'test';
  private viewInitialized = false;
  private refreshChildrenPending = false;

  @Output() caseCreated = new EventEmitter<boolean>();
  @Input() patientHeaderInput: PatientInformationHeaderInputModel = new PatientInformationHeaderInputModel();
  @Input() mode: CaseFormMode = 'create';
  @ViewChild(PatientInformationComponent) patientInformationComponent?: PatientInformationComponent;
  @ViewChild(TestInformationComponent) testInformationComponent?: TestInformationComponent;
  @ViewChild(PaymentInformationComponent) paymentInformationComponent?: PaymentInformationComponent;
  constructor(private createCaseService: CreateCaseService) {}

  ngAfterViewInit(): void {
    this.viewInitialized = true;
    if (this.isEditMode() && this.refreshChildrenPending) {
      this.refreshChildSections();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('patientHeaderInput' in changes) {
      const nextValue = changes['patientHeaderInput'].currentValue as PatientInformationHeaderInputModel | null | undefined;
      if (!nextValue) {
        return;
      }
      this.createCaseService.paymentInformation = { ...nextValue };
    }

    if ('mode' in changes || 'patientHeaderInput' in changes) {
      this.syncCaseModeData();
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

  saveCase(): void {
    console.log(this.createCaseService.createCasePayloadModel);
    if (this.isEditMode()) {
      const caseId = this.createCaseService.editingCaseId ?? this.patientHeaderInput?.caseId ?? 0;
      if (caseId <= 0) {
        return;
      }
      this.createCaseService.createCasePayloadModel.id = caseId;
      this.createCaseService.updateCase().subscribe((success) => {
        if (!success) {
          return;
        }

        this.caseCreated.emit(success);
        this.resetCreatePayload();
      });
      return;
    }

    this.createCaseService.createCase().subscribe((success) => {
      if (!success) {
        return;
      }

      this.caseCreated.emit(success);
      this.resetCreatePayload();
    });
  }

  private syncCaseModeData(): void {
    if (this.mode === 'edit') {
      const caseId = this.patientHeaderInput?.caseId ?? 0;
      if (caseId <= 0) {
        return;
      }

      this.loadCaseInformation(caseId);
      return;
    }

    this.resetCreatePayload();
    this.createCaseService.createCasePayloadModel.patientId = this.patientHeaderInput?.patientId ?? null;
    this.refreshChildSections();
  }

  private loadCaseInformation(caseId: number): void {
    this.createCaseService.getCaseInformation(caseId).subscribe((caseData) => {
      if (!caseData) {
        return;
      }

      this.applyCaseDataToPayload(caseData);
      this.createCaseService.paymentInformation = {
        ...this.createCaseService.paymentInformation,
        caseId: caseData.id ?? this.createCaseService.paymentInformation.caseId,
        CaseNumber: caseData.caseNumber ?? this.createCaseService.paymentInformation.CaseNumber,
        patientId: caseData.patientId ?? this.createCaseService.paymentInformation.patientId,
        name: caseData.patientName ?? this.createCaseService.paymentInformation.name,
        registrationDate: caseData.registrationDate ?? this.createCaseService.paymentInformation.registrationDate,
      };
      this.refreshChildSections();
    });
  }

  private applyCaseDataToPayload(caseData: CaseInformationApiModel): void {
    this.createCaseService.editingCaseId = caseData.id ?? null;
    this.createCaseService.createCasePayloadModel = new CreateCasePayload({
      patientId: caseData.patientId ?? null,
      registrationLocation: caseData.registrationLocation ?? null,
      destinationLocation: caseData.destinationLocation ?? null,
      registrationDate: caseData.registrationDate || new Date().toISOString(),
      reportingDate: caseData.reportingDate || new Date().toISOString(),
      referenceId: caseData.referenceId ?? null,
      referenceName: caseData.referenceName || '',
      consultantId: caseData.consultantId ?? null,
      consultantName: caseData.consultantName || '',
      totalAmount: this.toNumber(caseData.totalAmount),
      discount: this.toNumber(caseData.discount),
      less: this.toNumber(caseData.less),
      netAmount: this.toNumber(caseData.netAmount),
      paidAmount: this.toNumber(caseData.paidAmount),
      bankPaid: this.toNumber(caseData.bankPaid),
      due: this.toNumber(caseData.due),
      dueReceived: this.toNumber(caseData.dueReceived),
      bankDueReceived: this.toNumber(caseData.bankDueReceived),
      comments: caseData.comments || '',
      completed: Boolean(caseData.completed),
      createdBy: caseData.createdBy || 'admin',
      modifiedBy: caseData.modifiedBy || 'admin',
      details: Array.isArray(caseData.details)
        ? caseData.details.map((detail) => ({
            testId: detail.testId,
            testName: detail.testName,
            rate: this.toNumber(detail.rate),
            testStatus: detail.testStatus ?? 0,
            conductedAt: detail.conductedAt ?? 1001,
            reportingDate: detail.reportingDate || new Date().toISOString(),
            createdBy: detail.createdBy || caseData.createdBy || 'admin',
            status: detail.status ?? true,
            templateId: detail.templateId ?? 0,
            comments: detail.comments ?? null,
            isDelayed: detail.isDelayed ?? false,
            conductedBy: detail.conductedBy || '',
            approvedBy: detail.approvedBy ?? null,
            externalSystemDetailId: detail.externalSystemDetailId ?? null,
            syncDateTime: detail.syncDateTime ?? null,
            instrument: detail.instrument ?? null,
            outsource: detail.outsource ?? null,
          }))
        : [],
      payments: Array.isArray(caseData.payments)
        ? caseData.payments.map((payment) => ({
            method: payment.method ?? 0,
            type: payment.type ?? 0,
            amount: this.toNumber(payment.amount),
            cno: payment.cno || '',
            description: payment.description || '',
            createdBy: payment.createdBy || caseData.createdBy || 'admin',
            centerId: payment.centerId ?? caseData.registrationLocation ?? 0,
          }))
        : [],
      additionalSetting: caseData.additionalSetting ?? null,
      clinicalFindings: caseData.clinicalFindings ?? [],
      caseInfo: caseData.caseInfo ?? null,
      paymentOnline: caseData.paymentOnline ?? null,
      remarks: caseData.remarks ?? [],
      setting: caseData.setting ?? null,
      corporatePaymentFinancial: caseData.corporatePaymentFinancial ?? null,
    });
    this.createCaseService.calculatePayment();
  }

  private resetCreatePayload(): void {
    this.createCaseService.editingCaseId = null;
    this.createCaseService.createCasePayloadModel = new CreateCasePayload();
    this.createCaseService.calculatePayment();
  }

  private refreshChildSections(): void {
    if (!this.viewInitialized) {
      this.refreshChildrenPending = true;
      return;
    }

    this.patientInformationComponent?.syncFromPayload();
    this.testInformationComponent?.syncFromPayload();
    this.paymentInformationComponent?.syncFromPayload();
    this.refreshChildrenPending = false;
  }

  private toNumber(value: unknown): number {
    const numericValue = Number(value);
    return Number.isFinite(numericValue) ? numericValue : 0;
  }

  private isEditMode(): boolean {
    return this.mode === 'edit';
  }
}
