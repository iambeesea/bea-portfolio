import type { MetadataRoute } from 'next';
import { getPortfolioContent } from '@/lib/content';
import { site } from '@/lib/site';
import { categories } from '@/lib/work';

// Refresh like the pages do, so a project added in Supabase is listed without a new deploy.
export const revalidate = 300;

// The home page, the main pages, each work collection and one page per project.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects } = await getPortfolioContent();
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/work`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.url}/ai-studio`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    ...categories.map((c) => ({
      url: `${site.url}/work/${c.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    { url: `${site.url}/services`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
