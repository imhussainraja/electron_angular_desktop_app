import { Component } from '@angular/core';
import { PatientListService } from '../../patient-list.service';

@Component({
  selector: 'app-information-footer',
  imports: [],
  templateUrl: './information-footer.component.html',
  styleUrl: './information-footer.component.css',
})
export class InformationFooterComponent {
  constructor(public readonly patientListService: PatientListService) {}
}
