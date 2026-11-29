import { describe, expect, it } from 'vitest';

import { reductionFactorLabel } from './reduction-factors.service.js';

describe('reductionFactorLabel', () => {
  it('names one year, or several ascending and distinct', () => {
    expect(reductionFactorLabel([2026])).toBe('CII reduction factor 2026');
    expect(reductionFactorLabel([2027, 2026, 2027])).toBe(
      'CII reduction factors 2026, 2027',
    );
  });
});
