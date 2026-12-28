import { describe, expect, it, vi } from 'vitest';
import { getPublishedPosts } from '../../src/lib/blog';
import { GET } from '../../src/pages/search-index.json';

vi.mock('astro:content', () => ({
  getCollection: async (_name: string, filter: (entry: unknown) => boolean) => {
    const pubDate = new Date('2020-01-01');
    return [
      { id: 'legado', data: { pubDate, noindex: true } },
      { id: 'rascunho', data: { pubDate, draft: true } },
      { id: 'futuro', data: { pubDate: new Date('2100-01-01') } },
      { id: 'recente', data: { pubDate: new Date('2021-01-01') } },
    ].filter(filter);
  },
}));

describe('publicação', () => {
  it('mantém o legado acessível e não antecipa posts futuros ou rascunhos', async () => {
    expect((await getPublishedPosts()).map(post => post.id)).toEqual(['recente', 'legado']);
    const index = await (await GET()).json();
    expect(index.map((post: { slug: string }) => post.slug)).toEqual(['recente', 'legado']);
  });
});
