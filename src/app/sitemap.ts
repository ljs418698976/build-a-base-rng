import type { MetadataRoute } from 'next';
import { getGameConfig } from '@/lib/data';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const config = getGameConfig();
  const baseUrl = config.seo.baseUrl.replace(/\\/$/, '');
  const now = new Date();
  return config.routes.map((r) => {
    const path = r.path === '/' ? '' : r.path;
    const isHub = ['/codes', '/tier-list', '/calculator', '/updates'].includes(r.path);
    return {
      url: `${baseUrl}${path}/`,
      lastModified: now,
      changeFrequency: isHub ? 'daily' : 'weekly',
      priority: r.path === '/' ? 1.0 : (isHub ? 0.9 : 0.7),
    };
  });
}
