import rss from '@astrojs/rss';
import { getMetaDescription, getPostUrl, getPublishedPosts } from '../lib/blog';
import { SITE_ORIGIN } from '../lib/site';

export async function GET(context: any) {
  const sortedPosts = await getPublishedPosts();

  return rss({
    title: 'Doug Design Blog',
    description: 'Notícias, tutoriais e novidades de games, tecnologia, inteligência artificial e programação.',
    site: SITE_ORIGIN,
    items: sortedPosts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: getMetaDescription(post),
      link: getPostUrl(post),
    })),
    customData: `<language>pt-br</language>`,
  });
}
