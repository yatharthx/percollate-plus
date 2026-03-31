import { test, expect } from 'bun:test';
import { performance } from 'node:perf_hooks';
import { resolveSequence, resolveParallel } from '../src/util/promises';

const arr = [1, 2, 3];
const epsilon = 100;

test('resolveSequence', async () => {
	let begin = performance.now();
	let delay = 500;
	let res = await resolveSequence(arr, i => Promise.resolve(i), delay);
	let expected_duration = delay * (arr.length - 1);
	expect(res).toEqual(arr);
	expect(
		Math.abs(performance.now() - begin - expected_duration) < epsilon
	).toBe(true);
});

test('resolveParallel', async () => {
	let begin = performance.now();
	let res = await resolveParallel(arr, i => Promise.resolve(i));
	expect(res).toEqual(arr);
	expect(Math.abs(performance.now() - begin) < epsilon).toBe(true);
});
