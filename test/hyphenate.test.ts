import { test, expect } from 'bun:test';
import { JSDOM } from 'jsdom';
import querystring from 'querystring';
import { hyphenateDom } from '../src/hyphenate';

const dom = (content: any) => new JSDOM(content).window.document.firstChild;
const serializer = (el: any) => el.innerHTML;

test('hyphenateDom()', () => {
	const doc1 = dom`<head></head><body><div>Automation</div></body>`;
	const doc2 = dom`<div>Automation</div>`;
	const hyphen = querystring.unescape('%C2%AD');
	const testHtml = `<head></head><body><div>Automa${hyphen}tion</div></body>`;

	expect(serializer(hyphenateDom(doc1, 'en-us'))).toBe(testHtml);
	expect(serializer(hyphenateDom(doc2, 'en'))).toBe(testHtml);
});
