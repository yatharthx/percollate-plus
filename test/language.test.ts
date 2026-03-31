import { test, expect } from 'bun:test';
import { JSDOM } from 'jsdom';
import {
	textToIso6391 as textToLang,
	getLanguageAttribute
} from '../src/util/language';

const dom = (content: any) => new JSDOM(content);

test('textToLang()', () => {
	const text1 = `This is a test sentence!`;
	const text2 = 'مرحبا بالعالم!';
	const text3 = '你好，你叫什么名字？';
	const doc1 = dom`<html lang="en"></html>`;
	const doc2 = dom`<html></html>`;

	expect(textToLang(text1)).toBe('en');
	expect(textToLang(text2)).toBe('ar');
	expect(textToLang(text3)).toBe('zh');
	expect(getLanguageAttribute(doc1.window.document)).toBe('en');
	expect(getLanguageAttribute(doc2.window.document)).toBe(null);
});
