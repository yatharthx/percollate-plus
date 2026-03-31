import { test, expect } from 'bun:test';
import { pageSize, isLength } from '../src/util/page-size';

const valid_lengths = ['0', '1em', '.5cm', '1e-1mm', ' 4cm\t'];
const invalid_lengths = ['em', '4 cm', '1 2px'];

test('isLength', () => {
	valid_lengths.forEach(v => {
		expect(isLength(v)).toBeTruthy();
	});
	invalid_lengths.forEach(v => {
		expect(isLength(v)).toBeFalsy();
	});
});

test('pageSize', () => {
	expect(pageSize('a5')).toEqual({ format: 'a5' });
	expect(pageSize('b4')).toEqual({ width: '25cm', height: '35.3cm' });
	expect(pageSize('tabloid')).toEqual({});
	expect(pageSize('10cm')).toEqual({ width: '10cm', height: '10cm' });
	expect(pageSize('10in 40cm')).toEqual({ width: '10in', height: '40cm' });
	expect(pageSize('A4 landscape')).toEqual({ format: 'a4', landscape: true });
});
