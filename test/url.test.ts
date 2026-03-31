import { test, expect } from 'bun:test';
import { getURLOrigin, isURL } from '../src/util/url';

test('getURLOrigin', () => {
	expect(getURLOrigin('invalid')).toBe(undefined);
	expect(getURLOrigin('file:///Users/myuser/')).toBe(undefined);
	expect(getURLOrigin('https://github.com/user/repo')).toBe(
		'https://github.com'
	);
});

test('isURL', () => {
	expect(isURL('invalid')).toBe(false);
	expect(isURL('file:///Users/myuser/')).toBe(true);
	expect(isURL('https://github.com/user/repo')).toBe(true);
});
