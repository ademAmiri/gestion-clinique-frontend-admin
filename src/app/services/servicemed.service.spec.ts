import { TestBed } from '@angular/core/testing';

import { ServicemedService } from './servicemed.service';

describe('ServicemedService', () => {
  let service: ServicemedService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicemedService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
