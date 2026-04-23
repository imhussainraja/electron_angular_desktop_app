import { Component, EventEmitter, HostListener, Output } from '@angular/core';
import { PatientListService,PatientCaseRowModel } from '../../patient-list.service';

@Component({
  selector: 'app-case-list',
  imports: [],
  templateUrl: './case-list.component.html',
  styleUrl: './case-list.component.css',
})
export class CaselistComponent {
  @Output() openCreateCaseDialog = new EventEmitter<void>();
  menuOpen = false;
  menuX = 0;
  menuY = 0;
  selectedRow: PatientCaseRowModel | null = null;

  constructor(private readonly PatientListService: PatientListService) {}

  get rows(): PatientCaseRowModel[] {
    return this.PatientListService.getFilteredPatientCaseRows();
  }

  trackByCase(index: number, row: PatientCaseRowModel): string {
    return `${row.caseNumber}-${row.patientNo}-${row.caseRegDateTime}-${index}`;
  }

  openContextMenu(event: MouseEvent, row: PatientCaseRowModel): void {
    event.stopPropagation();

    this.selectedRow = row;
    this.menuOpen = true;

    const menuWidth = 220;
    const menuHeight = 170;
    const padding = 8;

    let x = event.clientX;
    let y = event.clientY;

    if (x + menuWidth > window.innerWidth - padding) {
      x = window.innerWidth - menuWidth - padding;
    }

    if (y + menuHeight > window.innerHeight - padding) {
      y = window.innerHeight - menuHeight - padding;
    }

    this.menuX = x;
    this.menuY = y;
  }

  closeContextMenu(): void {
    this.menuOpen = false;
  }

  newCase(): void {
    if (!this.selectedRow) return;
    this.openCreateCaseDialog.emit();
    this.closeContextMenu();
  }

  editCase(): void {
    if (!this.selectedRow) return;
    console.log('Edit Case:', this.selectedRow);
    this.closeContextMenu();
  }

  printSlip(): void {
    if (!this.selectedRow) return;
    console.log('Print Slip:', this.selectedRow);
    this.closeContextMenu();
  }

  deleteCase(): void {
    if (!this.selectedRow) return;
    console.log('Delete Case:', this.selectedRow);
    this.closeContextMenu();
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    this.closeContextMenu();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.closeContextMenu();
  }

  @HostListener('window:resize')
  onResize(): void {
    this.closeContextMenu();
  }
}
