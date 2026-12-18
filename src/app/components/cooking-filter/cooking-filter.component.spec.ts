import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CookingFilterComponent } from './cooking-filter.component';

describe('CookingFilterComponent', () => {
  let component: CookingFilterComponent;
  let fixture: ComponentFixture<CookingFilterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CookingFilterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CookingFilterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
