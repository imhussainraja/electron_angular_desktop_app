import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentsChargesComponent } from './comments-charges.component';

describe('CommentsChargesComponent', () => {
  let component: CommentsChargesComponent;
  let fixture: ComponentFixture<CommentsChargesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommentsChargesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommentsChargesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
