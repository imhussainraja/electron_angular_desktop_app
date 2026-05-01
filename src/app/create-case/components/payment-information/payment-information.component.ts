import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import { PaymentInformationModel } from '../../models/create-case.model';

@Component({
  selector: 'app-payment-information',
  imports: [FormsModule],
  templateUrl: './payment-information.component.html',
  styleUrl: './payment-information.component.css',
})
export class PaymentInformationComponent {
  // readonly paymentByOptions: string[] = ['Cash', 'M-PESA', 'Card', 'Bank Transfer'];
  // paymentInfo: PaymentInformationModel;
  // savedMessage = '';

  // constructor(private readonly createCaseService: CreateCaseService) {
  //   // this.paymentInfo = { ...this.createCaseService.createCasePayloadModel.paymentInformation };
  //   // this.recalculatePaymentSummary();
  // }

  // savePaymentInformation(): void {
  //   this.recalculatePaymentSummary();
  //   this.createCaseService.setPaymentInformation(this.paymentInfo);
  //   this.savedMessage = 'Saved';
  // }

  // recalculatePaymentSummary(): void {
  //   this.savedMessage = '';
  //   const testRows = this.createCaseService.createCaseData.testInformation.testRows;
  //   const totalTests = testRows.length;
  //   const totalAmount = testRows.reduce((sum, row) => sum + this.toNumber(row.rate), 0);
  //   const discount = this.toNumber(this.paymentInfo.discount);
  //   const lessAmount = this.toNumber(this.paymentInfo.lessAmount);
  //   const totalPaid = this.toNumber(this.paymentInfo.totalPaid);
  //   const paidAmount = this.toNumber(this.paymentInfo.paidAmount);
  //   const bankPaidAmount = this.toNumber(this.paymentInfo.bankPaidAmount);
  //   const dueReceived = this.toNumber(this.paymentInfo.dueReceived);
  //   const grandTotal = Math.max(totalAmount - discount - lessAmount, 0);
  //   const balance = grandTotal - totalPaid;

  //   this.paymentInfo = {
  //     ...this.paymentInfo,
  //     totalTests,
  //     totalAmount,
  //     discount,
  //     lessAmount,
  //     totalPaid,
  //     paidAmount,
  //     bankPaidAmount,
  //     dueReceived,
  //     grandTotal,
  //     balance,
  //   };
  // }

  // private toNumber(value: number): number {
  //   if (Number.isFinite(value)) {
  //     return value;
  //   }
  //   return 0;
  // }
}
