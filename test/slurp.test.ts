import { Readable } from 'node:stream';
import { test, expect } from 'bun:test';
import slurp from '../src/util/slurp';

test('slurp', async () => {
	const stream = new Readable();
	stream._read = () => {};
	stream.push('Hello');
	stream.push(null);

	const result = await slurp(stream).then(r => r.toString());
	expect(result).toBe('Hello');
});
