import { TestBed } from '@angular/core/testing';

import { Immatricolazione } from './immatricolazione';

describe('Immatricolazione', () => {
  let service: Immatricolazione;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Immatricolazione);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
