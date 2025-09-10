import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeUnoComponent } from './home-uno.component';

describe('HomeUnoComponent', () => {
  let component: HomeUnoComponent;
  let fixture: ComponentFixture<HomeUnoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeUnoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomeUnoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
