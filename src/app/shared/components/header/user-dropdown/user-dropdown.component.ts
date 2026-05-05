import { Component, Input } from '@angular/core';
import { DropdownComponent } from '../../ui/dropdown/dropdown.component';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { DropdownItemTwoComponent } from '../../ui/dropdown/dropdown-item/dropdown-item.component-two';
import { LocalStorageService } from '../../../services/local-storage.service';

@Component({
  selector: 'app-user-dropdown',
  templateUrl: './user-dropdown.component.html',
  imports:[CommonModule,RouterModule,DropdownComponent,DropdownItemTwoComponent]
})
export class UserDropdownComponent {
  private readonly authTokenStorageKey = 'authToken';

  @Input() compact = false;
  @Input() dropUp = false;
  isOpen = false;

  constructor(
    private readonly localStorageService: LocalStorageService,
    private readonly router: Router,
  ) {}

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  closeDropdown() {
    this.isOpen = false;
  }

  signOut(): void {
    this.localStorageService.remove(this.authTokenStorageKey);
    this.closeDropdown();
    this.router.navigateByUrl('/signin');
  }
}
