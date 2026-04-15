import { Component } from '@angular/core';

interface InformationFooterMetricModel {
  label: string;
  value: number;
}

@Component({
  selector: 'app-information-footer',
  imports: [],
  templateUrl: './information-footer.component.html',
  styleUrl: './information-footer.component.css',
})
export class InformationFooterComponent {
  readonly metrics: InformationFooterMetricModel[] = [
    { label: 'Total Cases:', value: 10 },
    { label: 'Net:', value: 49260 },
    { label: 'Paid:', value: 0 },
    { label: 'Due:', value: 27990 },
    { label: 'Due Rec.:', value: 20280 },
    { label: 'Bank Rec.:', value: 0 },
  ];
}
