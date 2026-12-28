import type { MetadataRoute } from 'next';
import { loadPublishedTopics } from '@/lib/content/load';
import { topicPath } from '@/lib/content/types';
import { absoluteUrl } from '@/lib/site';

/**
 * Home, About and every published topic: a fact has no page of its own, and
 * a draft is not for search engines. `lastModified` comes from the topic's own
 * `lastUpdated`, so it says something true rather than "whenever this built".
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const topics = await loadPublishedTopics();

  return [
    { url: absoluteUrl('/'), changeFrequency: 'weekly', priority: 1 },
    { url: absoluteUrl('/about'), changeFrequency: 'monthly', priority: 0.5 },
    ...topics.map((topic) => ({
      url: absoluteUrl(topicPath(topic.slug)),
      lastModified: topic.lastUpdated,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    })),
  ];
}
