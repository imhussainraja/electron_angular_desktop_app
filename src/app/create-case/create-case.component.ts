import { Component } from '@angular/core';
import { InformationFooterComponent } from '../patient-list/components/information-footer/information-footer.component';

@Component({
  selector: 'app-create-case',
  imports: [InformationFooterComponent],
  templateUrl: './create-case.component.html',
  styleUrl: './create-case.component.css',
})
export class CreateCaseComponent {}
