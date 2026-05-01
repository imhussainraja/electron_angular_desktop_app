import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';

@Component({
  selector: 'app-payment-information',
  imports: [FormsModule],
  templateUrl: './payment-information.component.html',
  styleUrl: './payment-information.component.css',
})
export class PaymentInformationComponent {
  readonly paymentByOptions: string[] = ['Cash', 'M-PESA', 'Card', 'Bank Transfer'];
  savedMessage = '';
  
  constructor(public readonly createCaseService: CreateCaseService) {
    this.recalculatePaymentSummary();
  }

  savePaymentInformation(): void {
  }

  recalculatePaymentSummary(): void {
    this.createCaseService.calculatePayment();
  }
}
