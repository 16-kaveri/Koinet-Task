import { TestBed } from '@angular/core/testing';

import { Landservice } from './landservice';

describe('Landservice', () => {
  let service: Landservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Landservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
