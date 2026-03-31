import fs from 'node:fs';
import { test, expect } from 'bun:test';
import { pdf, epub, html, configure } from '../index';
import epubchecker from 'epubchecker';

const testUrl = 'https://de.wikipedia.org/wiki/JavaScript';
const testPdf = new URL('percollate-output.pdf', import.meta.url);
const testPdfMultiple = new URL(
	'percollate-output-multiple-websites.pdf',
	import.meta.url
);
const testHtml = new URL('percollate-output.html', import.meta.url);
const testEpub = new URL('percollate-output.epub', import.meta.url);
const testWebtoHtml = new URL(
	'percollate-output-webToHtml.html',
	import.meta.url
);
const testHtmltoPdf = new URL(
	'percollate-output-htmlToPdf.pdf',
	import.meta.url
);

test('files exists', async () => {
	configure();
	await pdf([testUrl], { output: testPdf });
	await html([testUrl], { output: testHtml });
	expect(fs.existsSync(testPdf)).toBe(true);
	expect(fs.existsSync(testHtml)).toBe(true);
});

test('generate pdf with multiple websites', async () => {
	await pdf([testUrl, testUrl], { output: testPdfMultiple });
	expect(fs.existsSync(testPdfMultiple)).toBe(true);
});

test('generates valid epub', async () => {
	configure();
	await epub([testUrl], { output: testEpub });
	expect(fs.existsSync(testEpub)).toBe(true);
	const report = await epubchecker(testEpub);
	expect(report.checker.nFatal).toBe(0);
});

test('website to html & html to pdf', async () => {
	configure();
	await html([testUrl], { output: testWebtoHtml });
	await pdf([testWebtoHtml], { output: testHtmltoPdf });
});

test('programmatic api result', async () => {
	configure();

	const resultNull = await pdf([], { output: testPdf });
	expect(resultNull).toBe(null);

	const result = await pdf([testUrl], { output: testPdf });

	expect(result.items.length).toBeGreaterThan(0);
	expect(result.items[0].title).toBe('JavaScript');
	expect(result.items[0].originalContent.buffer.byteLength).toBeGreaterThan(
		0
	);
	expect(Object.keys(result.items[0].originalContent)).toContain(
		'contentType'
	);
	expect('options' in result).toBe(true);
	expect(result.options.output).toBe(testPdf);
});
