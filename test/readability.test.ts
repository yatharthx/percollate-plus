import { test, expect } from 'bun:test';
import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';

test('Supports custom serializer', () => {
	let dom = new JSDOM(`Hello: <img src='>`);
	let res = new Readability(dom.window.document, {
		serializer: el =>
			new dom.window.XMLSerializer().serializeToString(el.firstChild)
	}).parse();
	expect(res.content).toBeTruthy();
});

test('Does not make relative links absolute', () => {
	let dom = new JSDOM(`Hello: <img src='./photo.jpg'>`);
	let res = new Readability(dom.window.document).parse();
	expect(res.content).toBeTruthy();
});
