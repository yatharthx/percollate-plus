import { test, expect } from 'bun:test';
import outputPath from '../src/util/output-path';

test('outputPath', () => {
	expect(
		outputPath(
			[{ title: 'Hello' }],
			{ individual: true, output: 'test.pdf' },
			'.pdf'
		)
	).toBe('test-Hello.pdf');

	expect(
		outputPath([{ title: 'Hello' }], { output: 'test.pdf' }, '.pdf')
	).toBe('test.pdf');
});

test('overlapping names', () => {
	const cache: any = {};
	const t1 = outputPath([{ title: 'Overlapping Title' }], {}, '.pdf', cache);
	const t2 = outputPath([{ title: 'Overlapping Title' }], {}, '.pdf', cache);
	expect(t1).toBe('Overlapping-Title.pdf');
	expect(t2).toBe('Overlapping-Title-1.pdf');
});
