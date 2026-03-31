import { test, expect } from 'bun:test';
import { __test__ } from '../index';
const { fetchContent } = __test__;

test('fetchContent', async () => {
	await expect(fetchContent('example.com')).rejects.toThrow();

	await expect(fetchContent('http://localhost:8080/error')).rejects.toThrow();

	let template = new URL('../templates/default.html', import.meta.url);
	await expect(fetchContent(template)).resolves.toBeTruthy();
	await expect(fetchContent(template.pathname)).resolves.toBeTruthy();

	let missing = new URL(
		'../templates/default--missing.html',
		import.meta.url
	);
	await expect(fetchContent(missing.pathname)).rejects.toThrow();

	await expect(
		fetchContent('./templates/default.html')
	).resolves.toBeTruthy();
});
