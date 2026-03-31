import { test, expect } from 'bun:test';
import { cliopts } from '../src/cli-opts';

const argv = (str: string) => str.split(/\s+/);

test('cliopts', () => {
	expect(cliopts(argv('pdf - -u https://example.com'))).toEqual({
		command: 'pdf',
		operands: ['-'],
		opts: {
			url: ['https://example.com']
		}
	});
});
