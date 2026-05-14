import { describe, expect, it } from 'vitest';
import { merge } from '../src/merge';

describe('merge', () => {
  it('should merge three collections into ascending order', () => {
    const result = merge([1, 3, 5], [6, 4, 2], [0, 7, 8]);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it('should handle empty collections', () => {
    const result = merge([], [], []);

    expect(result).toEqual([]);
  });

  it('should handle duplicated numbers', () => {
    const result = merge([1, 2, 2], [5, 3, 2], [2, 4, 4]);

    expect(result).toEqual([1, 2, 2, 2, 2, 3, 4, 4, 5]);
  });

  it('should handle negative numbers', () => {
    const result = merge([-10, -5, 0], [8, 2, -1], [-3, 4, 9]);

    expect(result).toEqual([-10, -5, -3, -1, 0, 2, 4, 8, 9]);
  });

  it('should handle one collection only', () => {
    const result = merge([], [9, 7, 5], []);

    expect(result).toEqual([5, 7, 9]);
  });
});
