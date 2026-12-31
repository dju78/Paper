import { MetadataRoute } from 'next'
import { getAllPublications } from '../lib/publications'

export const dynamic = 'force-static'

// Change this date when page content is updated, so search engines know to look again.
const LAST_REVIEWED = '2026-12-31'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://omoyelejd.co.uk'
  const publications = await getAllPublications()
  // /articles is left out until something is published there.
  const paths = ['', '/about', '/publications', ...publications.map((pub) => `/${encodeURIComponent(pub.slug)}`)]

  return paths.map((path) => ({ url: `${baseUrl}${path}`, lastModified: LAST_REVIEWED }))
}
