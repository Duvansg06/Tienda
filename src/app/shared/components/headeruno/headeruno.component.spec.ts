import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderunoComponent } from './headeruno.component';

describe('HeaderunoComponent', () => {
  let component: HeaderunoComponent;
  let fixture: ComponentFixture<HeaderunoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderunoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderunoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
