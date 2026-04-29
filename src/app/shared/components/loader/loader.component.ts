import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { LoaderService } from '../../services/loader.service';

@Component({
  selector: 'app-loader',
  imports: [CommonModule],
  templateUrl: './loader.component.html',
})
export class LoaderComponent {
  readonly isLoading$;

  constructor(private readonly loaderService: LoaderService) {
    this.isLoading$ = this.loaderService.isLoading$;
  }
}

