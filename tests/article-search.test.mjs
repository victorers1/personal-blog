import assert from 'node:assert/strict';
import test from 'node:test';
import { parse } from 'parse5';
import { searchRecords } from '../scripts/lib/search-records.mjs';
import { searchAnchors } from '../src/lib/search-anchors.ts';

test('search indexes rendered article sections with stable paragraph destinations', () => {
  const html = `<!doctype html>
    <html lang="en">
      <head><link rel="canonical" href="https://example.com/en/posts/guide/"></head>
      <body>
        <nav><p>Latest posts</p></nav>
        <article data-search-record="posts" data-search-title="Guide">
          <div class="article-content prose" data-search-content>
            <h2 id="loops">Loops</h2>
            <span id="search-paragraph-1"></span>
            <p>Go counts from <code>0</code>.</p>
            <code-trace data-pagefind-ignore><p>Next step</p></code-trace>
            <p id="range-example">Slices support range.</p>
            <p aria-hidden="true">Hidden annotation</p>
          </div>
        </article>
      </body>
    </html>`;
  const anchors = searchAnchors(parse(html, { sourceCodeLocationInfo: true }));
  assert.equal(anchors.length, 2);
  const indexed = anchors
    .toReversed()
    .reduce(
      (page, { start, end, value }) =>
        page.slice(0, start) + value + page.slice(end),
      html,
    );

  assert.deepEqual(searchRecords(indexed), [
    {
      url: '/en/posts/guide/',
      language: 'en',
      kind: 'posts',
      title: 'Guide',
      description: '',
      sections: [
        { heading: 'Loops', id: 'loops', text: 'Loops' },
        {
          heading: 'Loops',
          id: 'search-paragraph-2',
          text: 'Go counts from 0.',
        },
        {
          heading: 'Loops',
          id: 'range-example',
          text: 'Slices support range.',
        },
      ],
      body: 'Loops Go counts from 0. Slices support range.',
    },
  ]);
});
