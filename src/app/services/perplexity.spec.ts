import { TestBed } from '@angular/core/testing';

import { Perplexity } from './perplexity';

describe('Perplexity', () => {
  let service: Perplexity;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Perplexity);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
