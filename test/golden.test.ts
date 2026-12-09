import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import Room from '../src/pages/index.astro';
import Desktop from '../src/pages/desktop.astro';
import V1 from '../src/pages/v1.astro';
import { fallback } from '../src/data/live';
import { vectors } from './golden';

const versions = { 'the room': Room, 'the desktop': Desktop, 'v1, the rack': V1 };

const decode = (s: string) =>
  s.replace(/&(amp|lt|gt|quot|#39|#x27|nbsp);/g, (_, e: string) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: ' ' })[e]!);

const read = (html: string) => {
  const body = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ');
  return {
    text: decode(body.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' '),
    hrefs: new Set([...body.matchAll(/\bhref="([^"]*)"/g)].map((m) => decode(m[1]))),
  };
};

const pages: Record<string, ReturnType<typeof read>> = {};

beforeAll(async () => {
  vi.stubGlobal('fetch', () => Promise.reject(new Error('offline')));
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  const container = await AstroContainer.create();
  for (const [name, page] of Object.entries(versions)) pages[name] = read(await container.renderToString(page));
});

describe.each(Object.keys(versions))('%s', (name) => {
  it.each(vectors(fallback))('shows $what', (v) => {
    const page = pages[name];
    if (v.text) expect(page.text).toContain(v.text);
    if (v.href) expect([...page.hrefs]).toContain(v.href);
  });
});
