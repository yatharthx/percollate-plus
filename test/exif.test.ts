import fs from 'node:fs';
import { test, expect } from 'bun:test';
import { pdf, configure } from '../index';

const testUrl = 'https://de.wikipedia.org/wiki/JavaScript';
const testPdf = new URL('percollate-output-exif.pdf', import.meta.url);

test('exif feature test', async () => {
	configure();
	await pdf([testUrl], { output: testPdf });

	expect(fs.existsSync(testPdf)).toBe(true);
});
