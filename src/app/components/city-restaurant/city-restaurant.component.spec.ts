import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CityRestaurantComponent } from './city-restaurant.component';

describe('CityRestaurantComponent', () => {
  let component: CityRestaurantComponent;
  let fixture: ComponentFixture<CityRestaurantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CityRestaurantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CityRestaurantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
