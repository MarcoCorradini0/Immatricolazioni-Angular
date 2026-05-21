import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Immatricolazioni } from './immatricolazioni';

describe('Immatricolazioni', () => {
  let component: Immatricolazioni;
  let fixture: ComponentFixture<Immatricolazioni>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Immatricolazioni],
    }).compileComponents();

    fixture = TestBed.createComponent(Immatricolazioni);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
