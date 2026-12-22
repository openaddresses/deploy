import { afterEach, describe, expect, it, vi } from 'vitest';
import confirm, { validate } from '../lib/confirm.js';

const prompt = vi.hoisted(() => vi.fn());

vi.mock('inquirer', () => ({
    default: { prompt }
}));

describe('confirm', () => {
    afterEach(() => {
        prompt.mockReset();
    });

    it('asks an input question with no default', async () => {
        prompt.mockResolvedValue({ answer: 'y' });

        await confirm('Continue?');

        const question = prompt.mock.calls[0][0] as { type: string, message: string, default?: string };
        expect(question.type).toBe('input');
        expect(question.message).toBe('Continue? (y/n)');
        expect(question.default).toBeUndefined();
    });

    it.each([['y', true], ['Yes', true], [' Y ', true], ['n', false], ['NO', false]])('maps %j to %s', async (answer, expected) => {
        prompt.mockResolvedValue({ answer });

        expect(await confirm('Continue?')).toBe(expected);
    });

    it.each(['y', 'n', 'yes', 'no', 'Y', ' N '])('accepts %j', (value) => {
        expect(validate(value)).toBe(true);
    });

    it.each(['', ' ', 'maybe', 'yy', 'nope', '1'])('rejects %j', (value) => {
        expect(validate(value)).toBe('Please answer y or n');
    });
});
