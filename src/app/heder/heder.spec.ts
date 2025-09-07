import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Heder } from './heder';

describe('Heder', () => {
  let component: Heder;
  let fixture: ComponentFixture<Heder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Heder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Heder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
