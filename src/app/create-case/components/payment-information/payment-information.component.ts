import { Component, HostListener, Output , EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import { CreateCasePaymentApiModel } from '../../models/create-case.model';

@Component({
  selector: 'app-payment-information',
  imports: [FormsModule],
  templateUrl: './payment-information.component.html',
  styleUrl: './payment-information.component.css',
})
export class PaymentInformationComponent implements OnInit {
  @Output() paymentInformationSaved = new EventEmitter<any>();
  private readonly paymentByLookupOptions: Array<{ id: number; name: string }> = [
    { id: 0, name: 'Cash' },
    { id: 1, name: 'Credit Card' },
    { id: 3, name: 'Cheque' }
  ];
  readonly paymentByOptions: string[] = this.paymentByLookupOptions.map((option) => option.name);
  savedMessage = '';
  isPaymentByOpen = false;
  paymentByInput = this.paymentByOptions[0];
  
  constructor(public readonly createCaseService: CreateCaseService) {
  }

  ngOnInit(): void {
    this.syncFromPayload();
  }

  togglePaymentByInput(): void {
    this.isPaymentByOpen = true;
  }

  selectPaymentBy(option: string): void {
    const selectedOption = this.paymentByLookupOptions.find((lookupOption) => lookupOption.name === option);
    if (!selectedOption) {
      return;
    }

    this.paymentByInput = selectedOption.name;
    this.upsertPrimaryPayment(selectedOption.id);
    this.isPaymentByOpen = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    this.closeDropdownIfOutside(event.target);
  }

  @HostListener('document:focusin', ['$event'])
  onDocumentFocusIn(event: FocusEvent): void {
    this.closeDropdownIfOutside(event.target);
  }

  savePaymentInformation(): void {
    this.paymentInformationSaved.emit("Payment information saved");
  }

  recalculatePaymentSummary(): void {
    this.createCaseService.calculatePayment();
  }

  syncFromPayload(): void {
    this.initializePaymentMethod();
    this.recalculatePaymentSummary();
  }

  private initializePaymentMethod(): void {
    const selectedMethod = this.createCaseService.createCasePayloadModel.payments[0]?.method;
    const selectedOption = this.paymentByLookupOptions.find((option) => option.id === selectedMethod) ?? this.paymentByLookupOptions[0];

    this.paymentByInput = selectedOption.name;
    this.upsertPrimaryPayment(selectedOption.id);
  }

  private upsertPrimaryPayment(methodId: number): void {
    const payload = this.createCaseService.createCasePayloadModel;
    const existingPayment = payload.payments[0];

    if (existingPayment) {
      existingPayment.method = methodId;
      return;
    }

    const defaultPayment: CreateCasePaymentApiModel = {
      method: methodId,
      type: 0,
      amount: 0,
      cno: '',
      description: '',
      createdBy: payload.createdBy || 'admin',
      centerId: payload.registrationLocation ?? 0,
    };

    payload.payments = [defaultPayment, ...payload.payments];
  }

  private closeDropdownIfOutside(target: EventTarget | null): void {
    if (!(target instanceof Element) || !target.closest('[data-dropdown]')) {
      this.isPaymentByOpen = false;
    }
  }
}
