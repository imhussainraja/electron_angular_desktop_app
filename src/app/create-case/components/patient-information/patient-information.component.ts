import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CreateCaseService } from '../../create-case.service';
import { PatientInformationModel } from '../../models/create-case.model';

@Component({
  selector: 'app-patient-information',
  imports: [FormsModule],
  templateUrl: './patient-information.component.html',
  styleUrl: './patient-information.component.css',
})
export class PatientInformationComponent {
  patientInfo: PatientInformationModel;

  constructor(private readonly createCaseService: CreateCaseService) {
    this.patientInfo = { ...this.createCaseService.createCaseData.patientInformation };
  }

  syncPatientInformation(): void {
    this.createCaseService.setPatientInformation(this.patientInfo);
    this.patientInfo = { ...this.createCaseService.createCaseData.patientInformation };
  }
}
