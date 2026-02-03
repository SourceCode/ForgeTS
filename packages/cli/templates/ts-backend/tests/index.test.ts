import { sum } from '../src/index.js';
import { describe, it, expect } from 'vitest';

describe('Core Logic', () => {
    it('should sum numbers correctly', () => {
        expect(sum(1, 2)).toBe(3);
    });
});
