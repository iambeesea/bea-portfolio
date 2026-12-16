import type { MetadataRoute } from 'next';
import { getPortfolioContent } from '@/lib/content';
import { site } from '@/lib/site';

// The home page, the Services page and one page per project.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getPortfolioContent();
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
