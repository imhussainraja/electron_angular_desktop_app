import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestHistorySearchComponent } from './test-history-search.component';

describe('TestHistorySearchComponent', () => {
  let component: TestHistorySearchComponent;
  let fixture: ComponentFixture<TestHistorySearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHistorySearchComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestHistorySearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
