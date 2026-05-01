import { CommonModule } from '@angular/common';
import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Component({
  selector: 'app-dialog-box',
  imports: [CommonModule],
  templateUrl: './dialog-box.component.html',
  styleUrl: './dialog-box.component.css',
})
export class DialogBoxComponent {
  @Input() isOpen = false;
  @Input() title = '';
  @Input() panelClass = '';
  @Input() showCloseButton = true;
  @Input() closeOnBackdrop = false;
  @Output() closeDialog = new EventEmitter<void>();

  onBackdropClick(): void {
    if (this.closeOnBackdrop) {
      this.closeDialog.emit();
    }
  }

  close(): void {
    this.closeDialog.emit();
  }

}
