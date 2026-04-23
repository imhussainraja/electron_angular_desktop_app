import { Component, EventEmitter, Output } from '@angular/core';
import { CreateCaseComponent } from '../../../create-case/create-case.component';

@Component({
  selector: 'app-create-case-dialog',
  imports: [CreateCaseComponent],
  templateUrl: './create-case-dialog.component.html',
  styleUrl: './create-case-dialog.component.css',
})
export class CreateCaseDialogComponent {
  @Output() closeDialog = new EventEmitter<void>();

  close(): void {
    this.closeDialog.emit();
  }
}
