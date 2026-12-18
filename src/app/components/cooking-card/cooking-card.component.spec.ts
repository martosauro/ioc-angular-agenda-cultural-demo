import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CookingCardComponent } from './cooking-card.component';

describe('CookingCardComponent', () => {
  let component: CookingCardComponent;
  let fixture: ComponentFixture<CookingCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CookingCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CookingCardComponent);
    component = fixture.componentInstance;

    // Ajusta el nombre del input si en CookingCardComponent no es 'item'
    fixture.componentRef.setInput('item', {
      id: '1',
      title: 'Taller de prova',
      category: 'gastronomia',
    });

    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});