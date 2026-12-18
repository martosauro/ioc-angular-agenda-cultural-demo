import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CookingBadgeComponent } from './cooking-badge.component';

describe('CookingBadgeComponent', () => {
  let component: CookingBadgeComponent;
  let fixture: ComponentFixture<CookingBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CookingBadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CookingBadgeComponent);
    component = fixture.componentInstance;

    // Ajusta el nombre del input ('category', 'label', 'type', etc.)
    fixture.componentRef.setInput('category', 'gastronomia');

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});