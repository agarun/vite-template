import { describe, expect, it } from 'vitest';
import { cn } from '../src/index';

describe('cn', () => {
  it('joins truthy class names and omits falsy values', () => {
    expect(cn('base', false, null, undefined, 'active')).toBe('base active');
  });

  it('returns an empty string when no classes are truthy', () => {
    expect(cn(false, null, undefined)).toBe('');
  });
});
