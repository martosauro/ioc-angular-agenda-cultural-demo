import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CookingListComponent } from './cooking-list.component';

describe('CookingListComponent', () => {
  let component: CookingListComponent;
  let fixture: ComponentFixture<CookingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CookingListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CookingListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
