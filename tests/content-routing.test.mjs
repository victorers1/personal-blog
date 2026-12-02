import assert from 'node:assert/strict';
import test from 'node:test';
import { chooseVariants, fileIdentity } from '../src/lib/content-variants.ts';
import { hasLocalePrefix, localeHref } from '../src/lib/locale-routing.ts';
import { canDiscover, canRender } from '../src/lib/policy.ts';
import { postPath } from '../src/lib/post-path.ts';

const locales = ['en', 'pt'];

test('switching from Markdown to MDX preserves the post identity in both locale variants', () => {
  const english = { key: 'guide', locale: 'en', bundle: false };
  assert.deepEqual(fileIdentity('guide.en.md', locales), english);
  assert.deepEqual(fileIdentity('guide.en.mdx', locales), english);
  assert.deepEqual(fileIdentity('guide.pt.mdx', locales), {
    ...english,
    locale: 'pt',
  });
});

test('translated posts take precedence over fallbacks regardless of file extension', () => {
  const entries = ['guide.en.mdx', 'guide.pt.md', 'notes.en.mdx'].map(
    (file) => {
      const { key, locale } = fileIdentity(file, locales);
      return { file, data: { _key: key, _locale: locale } };
    },
  );
  assert.deepEqual(
    chooseVariants(entries, 'pt', 'en', locales).map(({ file }) => file),
    ['guide.pt.md', 'notes.en.mdx'],
  );
});

test('duplicate Markdown and MDX files for the same language variant are rejected', () => {
  const entries = ['guide.en.md', 'guide.en.mdx'].map((file) => {
    const { key, locale } = fileIdentity(file, locales);
    return { data: { _key: key, _locale: locale } };
  });
  assert.throws(
    () => chooseVariants(entries, 'en', 'en', locales),
    /Duplicate content variant: guide \(en\)/,
  );
});

test('dated post paths use the configured site day around a year boundary', () => {
  const post = { slug: 'guide', date: new Date('2026-01-01T02:15:00Z') };
  assert.equal(postPath(post), 'guide');
  assert.equal(
    postPath(post, 'archive/[year]/[month]/[day]/', 'America/Sao_Paulo'),
    'archive/2025/12/31/guide',
  );
  assert.throws(() => postPath(post, 'page/[year]'), /reserved page prefix/);
});

test('localized URLs honor the base path and the default-language prefix policy', () => {
  const site = {
    base: '/blog/',
    defaultLocale: 'en',
    locales,
    localePrefixPolicy: 'omit-default-prefix',
  };
  assert.equal(localeHref(site, 'en', '/posts/guide/'), '/blog/posts/guide/');
  const translated = localeHref(site, 'pt', 'posts/guide/');
  assert.equal(translated, '/blog/pt/posts/guide/');
  assert.equal(hasLocalePrefix(translated, site), true);
  assert.equal(hasLocalePrefix('/blog/pt-archive/posts/guide/', site), false);
  assert.equal(hasLocalePrefix('/elsewhere/pt/posts/guide/', site), false);
});

test('a published hidden post has a page and stays out of discovery', () => {
  const now = new Date('2026-01-02T00:00:00Z');
  const post = { draft: false, hidden: true, date: now };
  assert.equal(canRender(post, false, false, now), true);
  assert.equal(canDiscover(post, now), false);
  assert.equal(canDiscover({ ...post, hidden: false }, now), true);
});

test('drafts and scheduled posts require development preview to render early', () => {
  const now = new Date('2026-01-02T00:00:00Z');
  const scheduled = {
    draft: false,
    hidden: false,
    date: new Date(now.getTime() + 1),
  };
  const draft = { draft: true, hidden: false, date: now };
  for (const post of [draft, scheduled]) {
    assert.equal(canRender(post, false, true, now), false);
    assert.equal(canRender(post, true, false, now), false);
    assert.equal(canRender(post, true, true, now), true);
    assert.equal(canDiscover(post, now), false);
  }
});
