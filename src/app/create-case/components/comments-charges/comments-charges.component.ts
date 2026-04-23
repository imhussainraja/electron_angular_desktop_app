import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface CommentChargeRowModel {
  remarkCode: string;
  remarks: string;
  rate: number;
}

@Component({
  selector: 'app-comments-charges',
  imports: [FormsModule],
  templateUrl: './comments-charges.component.html',
  styleUrl: './comments-charges.component.css',
})
export class CommentsChargesComponent {
  remarkCode = '8888';
  remarks = 'VISIT CHARGES';
  rate = '50';

  rows: CommentChargeRowModel[] = [
    { remarkCode: '8888', remarks: 'VISIT CHARGES', rate: 50 },
  ];

  addRow(): void {
    const remarkCode = this.remarkCode.trim();
    const remarks = this.remarks.trim();
    const parsedRate = Number.parseFloat(this.rate);

    if (remarkCode === '' || remarks === '') {
      return;
    }

    this.rows = [
      {
        remarkCode,
        remarks,
        rate: Number.isFinite(parsedRate) ? parsedRate : 0,
      },
      ...this.rows,
    ];

    this.remarkCode = '';
    this.remarks = '';
    this.rate = '';
  }

  trackByRow(index: number, row: CommentChargeRowModel): string {
    return `${row.remarkCode}-${row.remarks}-${index}`;
  }
}
