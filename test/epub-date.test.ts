import { test, expect } from 'bun:test';
import epubDate from '../src/util/epub-date';

test('epubDate()', () => {
	expect(epubDate(new Date(1595872743945))).toBe('2020-07-27T17:59:03Z');
});
