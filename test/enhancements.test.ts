import { test, expect } from 'bun:test';
import { JSDOM } from 'jsdom';
import {
	wikipediaSpecific,
	githubSpecific,
	imagesAtFullSize,
	wrapPreBlocks
} from '../src/enhancements';

const dom = (content: any) => new JSDOM(content).window.document;

test('wikipediaSpecific', () => {
	const doc1 = dom`
        <div class='normal-element'>Hello world</div>
        <span class='normal-element'>Hello</span>
    `;
	wikipediaSpecific(doc1);
	expect(doc1.querySelectorAll('.normal-element').length).toBe(2);

	const doc = dom`
        <div class='normal-element'>Hello world</div>
        <span class='mw-editsection'>Hello</span>
        <span class='normal-element'>Hello</span>
    `;

	expect(doc.querySelector('.mw-editsection')).not.toBeNull();

	wikipediaSpecific(doc);

	expect(doc.querySelector('.mw-editsection')).toBeNull();
	expect(doc.querySelectorAll('.normal-element').length).toBe(2);
});

test('imagesAtFullSize - strips width and height from all img elements', () => {
	const doc1 = dom(`
        <img src='image.png' width=500 height=200 />
        <div>
            <img src='imagew.png' width=100 height=200 />
        </div>
    `);

	doc1.querySelectorAll('img').forEach($img => {
		expect($img.width).not.toBe(0);
		expect($img.height).not.toBe(0);
	});

	imagesAtFullSize(doc1);

	doc1.querySelectorAll('img').forEach($img => {
		expect($img.width).toBe(0);
		expect($img.height).toBe(0);
	});
});

test('imagesAtFullSize - unlinks linked img elements if the link points to an image', () => {
	const doc = dom`
        <a href="/wow.png">
            <img src='/wow.png' width=500 height=200 />
        </a>
    `;

	expect(doc.querySelector('a')).not.toBeNull();

	imagesAtFullSize(doc);

	expect(doc.querySelector('a')).toBeNull();
	expect(doc.querySelector('img')).not.toBeNull();
});

test("imagesAtFullSize - doesn't unlink linked img elements if link doesn't point to an image", () => {
	const doc = dom`
        <a href="/some-random-link">
            <img src='image.png' width=500 height=200 />
        </a>
    `;

	expect(doc.querySelector('a')).not.toBeNull();
	expect(doc.querySelector('img').src).toBe('image.png');

	imagesAtFullSize(doc);

	expect(doc.querySelector('a')).not.toBeNull();
	expect(doc.querySelector('img').src).toBe('image.png');
});

test('imagesAtFullSize - changes image source to the link for linked img elements', () => {
	const doc = dom`
        <a href="/wow.png">
            <img src='image.png' width=500 height=200 />
        </a>
    `;

	expect(doc.querySelector('img').src).toBe('image.png');

	imagesAtFullSize(doc);

	expect(doc.querySelector('img').src).toBe('/wow.png');
});

test('imagesAtFullSize - ignores Wikipedia special File: URLs', () => {
	const doc = dom`
		<a href="https://en.wikipedia.org/wiki/File:JavaScript_code.png" class="image"><img alt="JavaScript code.png" src="//upload.wikimedia.org/wikipedia/commons/thumb/a/a4/JavaScript_code.png/300px-JavaScript_code.png" decoding="async" srcset="//upload.wikimedia.org/wikipedia/commons/thumb/a/a4/JavaScript_code.png/450px-JavaScript_code.png 1.5x, //upload.wikimedia.org/wikipedia/commons/thumb/a/a4/JavaScript_code.png/600px-JavaScript_code.png 2x" data-file-width="882" data-file-height="587" width="300" height="200"></a>
        <a href="https://de.wikipedia.org/wiki/Datei:Wien_logo.svg" class="image" title="Logo"><img alt="Logo" src="//upload.wikimedia.org/wikipedia/commons/thumb/1/15/Wien_logo.svg/150px-Wien_logo.svg.png" decoding="async" srcset="//upload.wikimedia.org/wikipedia/commons/thumb/1/15/Wien_logo.svg/225px-Wien_logo.svg.png 1.5x, //upload.wikimedia.org/wikipedia/commons/thumb/1/15/Wien_logo.svg/300px-Wien_logo.svg.png 2x" data-file-width="512" data-file-height="234" width="150" height="69"></a>
        <a href="https://da.m.wikipedia.org/wiki/Fil:Danmark-locator.png" class="image"><img src="//upload.wikimedia.org/wikipedia/commons/thumb/3/37/Danmark-locator.png/220px-Danmark-locator.png" decoding="async" class="thumbimage" srcset="//upload.wikimedia.org/wikipedia/commons/thumb/3/37/Danmark-locator.png/220px-Danmark-locator.png 1.5x" data-file-width="330" data-file-height="355" width="220" height="237"></a>
    `;
	const urls = [
		'//upload.wikimedia.org/wikipedia/commons/thumb/a/a4/JavaScript_code.png/300px-JavaScript_code.png',
		'//upload.wikimedia.org/wikipedia/commons/thumb/1/15/Wien_logo.svg/150px-Wien_logo.svg.png',
		'//upload.wikimedia.org/wikipedia/commons/thumb/3/37/Danmark-locator.png/220px-Danmark-locator.png'
	];

	expect(
		Array.from(doc.querySelectorAll('img')).map((img: any) => img.src)
	).toEqual(urls);

	imagesAtFullSize(doc);

	expect(
		Array.from(doc.querySelectorAll('img')).map((img: any) => img.src)
	).toEqual(urls);
});

test('githubSpecific', () => {
	const doc = dom`
		<h2>
			<a class='anchor' id='user-content-some-anchor' href='#some-anchor'>
				<svg></svg>
			</a>
			My heading
		</h2>
	`;

	githubSpecific(doc);

	expect(doc.querySelector('h2 a').getAttribute('id')).toBe('some-anchor');
});

test('wrapPreBlocks', () => {
	const doc1 = dom`
		<p>Here is the command:</p>
		<pre>cd my-app/</pre>`;

	wrapPreBlocks(doc1);

	expect(doc1.body.innerHTML).toContain(
		'<figure><pre>cd my-app/</pre></figure>'
	);

	const doc2 = dom`
		<p>Here is the command:</p>
		<figure><pre>cd my-app/</pre><figcaption>The command</figcaption></figure>`;

	wrapPreBlocks(doc2);

	expect(doc2.body.innerHTML).toContain(
		'<figure><pre>cd my-app/</pre><figcaption>The command</figcaption></figure>'
	);

	const doc3 = dom`
		<p>Here is the command:</p>
		<div><pre>cd my-app/</pre></div>`;

	wrapPreBlocks(doc3);

	expect(doc3.body.innerHTML).toContain(
		'<figure><pre>cd my-app/</pre></figure>'
	);
});
